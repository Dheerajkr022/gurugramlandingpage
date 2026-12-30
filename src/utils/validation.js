/**
 * Client-side validation helpers matching server-side rules.
 */

export function normalizePhone(raw) {
  return String(raw || '').replace(/[^\d+]/g, '');
}

export function isValidIndianMobile(raw) {
  const digits = String(raw || '').replace(/\D/g, '');
  // Accept 10-digit Indian mobile numbers starting with 6-9, with optional +91 / 91 / 0 prefix
  const cleaned =
    digits.length === 12 && digits.startsWith('91')
      ? digits.slice(2)
      : digits.length === 11 && digits.startsWith('0')
        ? digits.slice(1)
        : digits;
  return /^[6-9]\d{9}$/.test(cleaned);
}

export function isValidEmail(email) {
  if (!email || !email.trim()) return true; // Optional unless configured as required
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());
}

export function validateLeadFields(values, { requireVisitDate = false } = {}) {
  const errors = {};

  const name = String(values.name || '').trim();
  if (name.length < 2) {
    errors.name = 'Please enter your full name.';
  }

  if (!isValidIndianMobile(values.phone)) {
    errors.phone = 'Please enter a valid 10-digit mobile number.';
  }

  if (values.email && !isValidEmail(values.email)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (requireVisitDate && values.visitDate) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const chosen = new Date(`${values.visitDate}T00:00:00`);
    if (Number.isNaN(chosen.getTime()) || chosen < today) {
      errors.visitDate = 'Please select today or a future date.';
    }
  }

  if (!values.challengeAnswer || !String(values.challengeAnswer).trim()) {
    errors.challengeAnswer = 'Please solve the quick check.';
  }

  if (!values.consent) {
    errors.consent = 'Please confirm your consent so we can contact you.';
  }

  return errors;
}

export function getTodayIsoDate() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}
