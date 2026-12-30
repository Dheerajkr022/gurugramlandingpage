# Experion Emerelle Reserve — Landing Page

A responsive, editorial, conversion-focused landing page built with **React + Vite**, **Framer Motion (`motion/react`)**, and a lightweight **Node.js lead API** implementing HMAC-signed arithmetic verification tokens, server-side validation, and IP rate limiting.

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start the lead verification API (port 8787)
npm run server

# 3. In a second terminal, start the frontend dev server (port 5173)
npm run dev
```

For a production build:

```bash
npm run build
npm run preview
```

## Project Structure

```text
├── public/images/
│   ├── hero/
│   ├── project/
│   ├── amenities/
│   └── gallery/
├── server/
│   └── leadServer.js         # /api/challenge & /api/lead with HMAC verification
├── src/
│   ├── components/           # Header, Hero, LeadForm, Modal, Lightbox, all sections
│   ├── data/
│   │   └── projectContent.js # Central editable content & asset configuration
│   ├── styles/
│   │   ├── tokens.css        # Colour, typography, spacing & radius tokens
│   │   ├── global.css        # Reset, typography, buttons, layout primitives
│   │   └── components.css    # Section and component styling
│   ├── utils/
│   │   ├── validation.js     # Client-side validation helpers
│   │   └── tracking.js       # GA4 dataLayer events (PII-stripped) & UTM capture
│   ├── App.jsx
│   └── main.jsx
└── index.html
```

## Environment Variables (Lead API)

- `PORT` — API port (default: `8787`)
- `CHALLENGE_SECRET` — Secret key for HMAC-SHA256 signing of arithmetic challenge tokens (recommended to set in production)
- `CRM_WEBHOOK_URL` — Optional HTTPS webhook URL to forward accepted leads directly to your CRM (if omitted, leads are appended locally to `server/leads.jsonl`)

## Pre-Launch Verification Checklist

All uncertain or low-resolution details from the reference brief are intentionally flagged in `src/data/projectContent.js` rather than fabricated:

- Confirm **RERA registration number** and official regulatory URL.
- Confirm exact **project address and map pin** (Sector 53, Gurugram).
- Confirm **area definitions** (carpet, built-up, or saleable) and exact meaning of **“+ U”**.
- Confirm **land parcel (8 acres)** and **tower count (5 towers)**.
- Replace illustrative architectural imagery with **developer-approved renders/photography**, including photos for **Spa & Wellness** and **Barbeque Area**.
- Add verified **distance / drive-time** figures in the Location section.
- Replace `server/leads.jsonl` storage with your production CRM webhook or database.
- Add approved **Privacy Policy** and **Terms & Conditions** pages/links.
