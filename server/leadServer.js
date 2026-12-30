/**
 * Lightweight Node.js API server for lead capture & arithmetic challenge verification.
 * Run alongside Vite dev server: `npm run server`
 *
 * Security features:
 * - HMAC-SHA256 signed short-lived challenge tokens (answer never sent to client)
 * - Server-side field validation matching frontend rules
 * - Basic in-memory IP rate limiting
 * - Optional CRM webhook forwarding via `CRM_WEBHOOK_URL` env var
 * - Local persistence fallback to `server/leads.jsonl` (gitignored; replace with CRM/DB in prod)
 * - Zero personal data printed to console logs
 */

import http from 'node:http';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT || 8787);
const SECRET = process.env.CHALLENGE_SECRET || crypto.randomBytes(32).toString('hex');
const CRM_WEBHOOK_URL = process.env.CRM_WEBHOOK_URL || '';
const LEADS_FILE = path.join(__dirname, 'leads.jsonl');

// In-memory rate limiting: max 10 submissions per IP per 10 minutes
const rateMap = new Map();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 10;

function isRateLimited(ip) {
  const now = Date.now();
  const entry = rateMap.get(ip) || { count: 0, start: now };
  if (now - entry.start > WINDOW_MS) {
    rateMap.set(ip, { count: 1, start: now });
    return false;
  }
  entry.count += 1;
  rateMap.set(ip, entry);
  return entry.count > MAX_REQUESTS;
}

function signPayload(payloadObj) {
  const data = Buffer.from(JSON.stringify(payloadObj)).toString('base64url');
  const sig = crypto.createHmac('sha256', SECRET).update(data).digest('base64url');
  return `${data}.${sig}`;
}

function verifyToken(token) {
  if (!token || typeof token !== 'string' || !token.includes('.')) return null;
  const [data, sig] = token.split('.');
  const expected = crypto.createHmac('sha256', SECRET).update(data).digest('base64url');
  if (sig.length !== expected.length) return null;
  if (!crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expected))) return null;
  try {
    const parsed = JSON.parse(Buffer.from(data, 'base64url').toString('utf8'));
    if (Date.now() > parsed.exp) return null;
    return parsed;
  } catch {
    return null;
  }
}

function createChallenge() {
  const isAdd = Math.random() > 0.35;
  const a = Math.floor(Math.random() * 7) + 2;
  const b = Math.floor(Math.random() * 5) + 1;
  const question = isAdd ? `${a} + ${b} = ?` : `${a + b} - ${b} = ?`;
  const answer = isAdd ? a + b : a;
  const token = signPayload({
    answer,
    exp: Date.now() + 15 * 60 * 1000, // 15 minutes
    nonce: crypto.randomBytes(6).toString('hex'),
  });
  return { question, token };
}

function isValidIndianMobile(raw) {
  const digits = String(raw || '').replace(/\D/g, '');
  const cleaned =
    digits.length === 12 && digits.startsWith('91')
      ? digits.slice(2)
      : digits.length === 11 && digits.startsWith('0')
        ? digits.slice(1)
        : digits;
  return /^[6-9]\d{9}$/.test(cleaned);
}

function sendJson(res, status, body) {
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
  });
  res.end(JSON.stringify(body));
}

function readJsonBody(req, maxBytes = 64 * 1024) {
  return new Promise((resolve, reject) => {
    let raw = '';
    req.on('data', (chunk) => {
      raw += chunk;
      if (raw.length > maxBytes) {
        reject(new Error('Payload too large'));
        req.destroy();
      }
    });
    req.on('end', () => {
      try {
        resolve(JSON.parse(raw || '{}'));
      } catch {
        reject(new Error('Invalid JSON'));
      }
    });
    req.on('error', reject);
  });
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url || '/', `http://localhost:${PORT}`);
  const ip =
    String(req.headers['x-forwarded-for'] || '').split(',')[0].trim() ||
    req.socket.remoteAddress ||
    'unknown';

  if (req.method === 'GET' && url.pathname === '/api/challenge') {
    return sendJson(res, 200, createChallenge());
  }

  if (req.method === 'POST' && url.pathname === '/api/lead') {
    if (isRateLimited(ip)) {
      return sendJson(res, 429, {
        message: 'Too many enquiries submitted from this connection. Please try again later.',
      });
    }

    let body;
    try {
      body = await readJsonBody(req);
    } catch {
      return sendJson(res, 400, { message: 'Invalid request payload.' });
    }

    const fieldErrors = {};
    const name = String(body.name || '').trim().slice(0, 120);
    const phone = String(body.phone || '').trim().slice(0, 24);
    const email = String(body.email || '').trim().slice(0, 160);
    const consent = Boolean(body.consent);

    if (name.length < 2) {
      fieldErrors.name = 'Please enter your full name.';
    }
    if (!isValidIndianMobile(phone)) {
      fieldErrors.phone = 'Please enter a valid 10-digit mobile number.';
    }
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      fieldErrors.email = 'Please enter a valid email address.';
    }
    if (!consent) {
      fieldErrors.consent = 'Please confirm your consent so we can contact you.';
    }

    const verified = verifyToken(body.challenge_token);
    if (!verified) {
      return sendJson(res, 400, {
        message: 'Your quick check expired. Please solve the new question and submit again.',
        fieldErrors: {
          ...fieldErrors,
          challengeAnswer: 'Please solve the new quick check question.',
        },
        refreshChallenge: true,
      });
    }

    const submittedAnswer = Number(String(body.challenge_answer || '').trim());
    if (!Number.isFinite(submittedAnswer) || submittedAnswer !== verified.answer) {
      return sendJson(res, 400, {
        message: 'Please check the highlighted fields and try again.',
        fieldErrors: {
          ...fieldErrors,
          challengeAnswer: 'That answer doesn’t look right. Please try again.',
        },
        refreshChallenge: true,
      });
    }

    if (Object.keys(fieldErrors).length > 0) {
      return sendJson(res, 400, {
        message: 'Please review the highlighted fields and try again.',
        fieldErrors,
      });
    }

    const leadRecord = {
      id: crypto.randomUUID(),
      name,
      phone,
      email,
      configuration: String(body.configuration || '').slice(0, 60),
      enquiry_type: String(body.enquiry_type || 'callback').slice(0, 40),
      preferred_visit_date: String(body.preferred_visit_date || '').slice(0, 20),
      source: String(body.source || 'web').slice(0, 80),
      page_url: String(body.page_url || '').slice(0, 500),
      utm_source: String(body.utm_source || '').slice(0, 120),
      utm_medium: String(body.utm_medium || '').slice(0, 120),
      utm_campaign: String(body.utm_campaign || '').slice(0, 120),
      utm_term: String(body.utm_term || '').slice(0, 120),
      utm_content: String(body.utm_content || '').slice(0, 120),
      consent: true,
      submitted_at: new Date().toISOString(),
    };

    try {
      if (CRM_WEBHOOK_URL) {
        const crmRes = await fetch(CRM_WEBHOOK_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(leadRecord),
        });
        if (!crmRes.ok) {
          console.error(`CRM forwarding failed with status ${crmRes.status}`);
          return sendJson(res, 502, {
            message:
              'We could not reach our enquiry system right now. Your details were kept—please try again shortly.',
          });
        }
      } else {
        fs.appendFileSync(LEADS_FILE, `${JSON.stringify(leadRecord)}\n`, 'utf8');
      }

      console.log(`Lead accepted (${leadRecord.enquiry_type}, source=${leadRecord.source})`);
      return sendJson(res, 201, {
        ok: true,
        lead_id: leadRecord.id,
      });
    } catch {
      console.error('Lead persistence error');
      return sendJson(res, 500, {
        message: 'Something went wrong while saving your enquiry. Please try again.',
      });
    }
  }

  return sendJson(res, 404, { message: 'Not found' });
});

server.listen(PORT, () => {
  console.log(`Experion Emerelle lead API listening on http://localhost:${PORT}`);
});
