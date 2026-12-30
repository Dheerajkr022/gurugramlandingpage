/**
 * Analytics & UTM attribution helper.
 * IMPORTANT: Never pass PII (name, phone, email) to analytics events.
 */

const UTM_KEYS = [
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_term',
  'utm_content',
];

const STORAGE_KEY = 'emerelle_attribution_v1';

export function captureAttribution() {
  if (typeof window === 'undefined') return {};
  const params = new URLSearchParams(window.location.search);
  const current = {};

  UTM_KEYS.forEach((key) => {
    const val = params.get(key);
    if (val) current[key] = val.slice(0, 120);
  });

  try {
    const saved = JSON.parse(window.sessionStorage.getItem(STORAGE_KEY) || '{}');
    const merged = {
      ...saved,
      ...current,
      landing_page: saved.landing_page || window.location.href,
      referrer: saved.referrer || document.referrer || '',
    };
    window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(merged));
    return merged;
  } catch {
    return {
      ...current,
      landing_page: window.location.href,
      referrer: document.referrer || '',
    };
  }
}

export function getAttribution() {
  if (typeof window === 'undefined') return {};
  try {
    return JSON.parse(window.sessionStorage.getItem(STORAGE_KEY) || '{}');
  } catch {
    return {};
  }
}

export function trackEvent(eventName, payload = {}) {
  if (typeof window === 'undefined') return;
  // Strip any accidental PII keys before emitting
  const safePayload = { ...payload };
  ['name', 'phone', 'email', 'mobile', 'full_name'].forEach((k) => {
    delete safePayload[k];
  });

  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: eventName,
    ...safePayload,
    timestamp: new Date().toISOString(),
  });
}
