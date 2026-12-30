import React, { useCallback, useEffect, useId, useRef, useState } from 'react';
import { CONFIGURATION_OPTIONS } from '../data/projectContent';
import { getTodayIsoDate, validateLeadFields } from '../utils/validation';
import { getAttribution, trackEvent } from '../utils/tracking';
import { IconArrowRight, IconMail, IconPhone, IconUser } from './Icons';

function createLocalFallbackChallenge() {
  const isAdd = Math.random() > 0.35;
  const a = Math.floor(Math.random() * 7) + 2;
  const b = Math.floor(Math.random() * 5) + 1;
  const prompt = isAdd ? `${a} + ${b}` : `${a + b} - ${b}`;
  return {
    question: `${prompt} = ?`,
    _localCheck: isAdd ? a + b : a,
    token: null,
  };
}

export default function LeadForm({
  source = 'general_form',
  enquiryType = 'callback',
  initialConfiguration = '',
  submitLabel = 'Enquire Now',
  showVisitDate = false,
  showIcons = false,
  layout = 'stacked', // 'stacked' | 'inline'
  onSuccess,
}) {
  const formId = useId();
  const hasTrackedStart = useRef(false);

  const [values, setValues] = useState({
    name: '',
    phone: '',
    email: '',
    configuration: initialConfiguration || '3 BHK',
    visitDate: '',
    challengeAnswer: '',
    consent: false,
  });

  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const [serverError, setServerError] = useState('');
  const [challenge, setChallenge] = useState({
    question: 'Loading...',
    token: null,
    _localCheck: null,
  });

  useEffect(() => {
    if (initialConfiguration) {
      setValues((prev) => ({ ...prev, configuration: initialConfiguration }));
    }
  }, [initialConfiguration]);

  const loadChallenge = useCallback(async () => {
    try {
      const res = await fetch('/api/challenge', { method: 'GET' });
      if (!res.ok) throw new Error('Challenge endpoint unavailable');
      const data = await res.json();
      setChallenge({ question: data.question, token: data.token, _localCheck: null });
    } catch {
      setChallenge(createLocalFallbackChallenge());
    }
  }, []);

  useEffect(() => {
    loadChallenge();
  }, [loadChallenge]);

  const handleFieldChange = (field) => (event) => {
    const nextValue =
      event.target.type === 'checkbox' ? event.target.checked : event.target.value;

    if (!hasTrackedStart.current) {
      hasTrackedStart.current = true;
      trackEvent('lead_form_start', { source, enquiry_type: enquiryType });
    }

    setValues((prev) => ({ ...prev, [field]: nextValue }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
    if (serverError) setServerError('');
  };

  const handleRefreshChallenge = () => {
    setValues((prev) => ({ ...prev, challengeAnswer: '' }));
    if (errors.challengeAnswer) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next.challengeAnswer;
        return next;
      });
    }
    loadChallenge();
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (status === 'submitting') return;

    const clientErrors = validateLeadFields(values, { requireVisitDate: showVisitDate });
    if (Object.keys(clientErrors).length > 0) {
      setErrors(clientErrors);
      trackEvent('lead_form_validation_error', {
        source,
        enquiry_type: enquiryType,
        fields: Object.keys(clientErrors).join(','),
      });
      return;
    }

    setErrors({});
    setServerError('');
    setStatus('submitting');

    const attribution = getAttribution();
    const payload = {
      name: values.name.trim(),
      phone: values.phone.trim(),
      email: values.email.trim(),
      configuration: values.configuration,
      enquiry_type: enquiryType,
      preferred_visit_date: showVisitDate ? values.visitDate || '' : '',
      source,
      page_url: window.location.href,
      utm_source: attribution.utm_source || '',
      utm_medium: attribution.utm_medium || '',
      utm_campaign: attribution.utm_campaign || '',
      utm_term: attribution.utm_term || '',
      utm_content: attribution.utm_content || '',
      consent: values.consent,
      challenge_token: challenge.token,
      challenge_answer: values.challengeAnswer.trim(),
      submitted_at: new Date().toISOString(),
    };

    trackEvent('lead_form_submit', {
      source,
      enquiry_type: enquiryType,
      configuration: values.configuration,
    });

    try {
      if (challenge.token) {
        const res = await fetch('/api/lead', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
        const data = await res.json().catch(() => ({}));

        if (!res.ok) {
          if (data.fieldErrors && typeof data.fieldErrors === 'object') {
            setErrors(data.fieldErrors);
          }
          if (data.refreshChallenge) {
            setValues((prev) => ({ ...prev, challengeAnswer: '' }));
            await loadChallenge();
          }
          setServerError(
            data.message ||
              'We could not submit your enquiry right now. Please check your details and try again.'
          );
          setStatus('error');
          return;
        }
      } else {
        const numericAnswer = Number(values.challengeAnswer.trim());
        if (numericAnswer !== challenge._localCheck) {
          setErrors({
            challengeAnswer: 'That answer doesn’t look right. Please try again.',
          });
          setValues((prev) => ({ ...prev, challengeAnswer: '' }));
          setChallenge(createLocalFallbackChallenge());
          setStatus('idle');
          return;
        }

        setServerError(
          'Lead backend is not running in this static preview. Start the local API server (`npm run server`) or connect your CRM endpoint to accept live submissions.'
        );
        setStatus('error');
        return;
      }

      trackEvent('generate_lead', {
        source,
        enquiry_type: enquiryType,
        configuration: values.configuration,
      });

      const specificEventMap = {
        brochure: 'brochure_request',
        floor_plan: 'floor_plan_request',
        price_breakup: 'price_breakup_request',
        site_visit: 'site_visit_request',
      };
      if (specificEventMap[enquiryType]) {
        trackEvent(specificEventMap[enquiryType], {
          source,
          configuration: values.configuration,
        });
      }

      setStatus('success');
      if (onSuccess) onSuccess(payload);
    } catch {
      setServerError(
        'A network error occurred while submitting your enquiry. Your details have been kept—please try again.'
      );
      setStatus('error');
    }
  };

  if (status === 'success') {
    return (
      <div className="form-success" role="status" aria-live="polite">
        <h3 className="form-success__title">Thank you for your enquiry</h3>
        <p className="form-success__text">
          We have received your request for <strong>{values.configuration}</strong>. A
          representative from the project sales team will contact you shortly.
        </p>
        <button
          type="button"
          className="btn btn--outline btn--sm"
          onClick={() => {
            setStatus('idle');
            setValues((prev) => ({ ...prev, challengeAnswer: '', visitDate: '' }));
            loadChallenge();
          }}
        >
          Submit another enquiry
        </button>
      </div>
    );
  }

  return (
    <form className="lead-form" onSubmit={handleSubmit} noValidate>
      {serverError && (
        <div className="form-banner form-banner--error" role="alert">
          {serverError}
        </div>
      )}

      {layout === 'inline' ? (
        <>
          <div className="lead-form__inline-row">
            <div className="field">
              <label className="sr-only" htmlFor={`${formId}-name`}>Full name</label>
              <div className="field__input-wrap">
                <span className="field__icon"><IconUser size={15} /></span>
                <input
                  id={`${formId}-name`}
                  name="name"
                  type="text"
                  autoComplete="name"
                  className={`field__input field__input--with-icon ${errors.name ? 'field__input--invalid' : ''}`}
                  placeholder="Full Name"
                  value={values.name}
                  onChange={handleFieldChange('name')}
                  required
                />
              </div>
              {errors.name && <span className="field__error">{errors.name}</span>}
            </div>

            <div className="field">
              <label className="sr-only" htmlFor={`${formId}-phone`}>Mobile number</label>
              <div className="field__input-wrap">
                <span className="field__icon"><IconPhone size={15} /></span>
                <input
                  id={`${formId}-phone`}
                  name="phone"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  className={`field__input field__input--with-icon ${errors.phone ? 'field__input--invalid' : ''}`}
                  placeholder="Mobile Number"
                  value={values.phone}
                  onChange={handleFieldChange('phone')}
                  required
                />
              </div>
              {errors.phone && <span className="field__error">{errors.phone}</span>}
            </div>

            <div className="field">
              <label className="sr-only" htmlFor={`${formId}-date`}>Preferred date</label>
              <input
                id={`${formId}-date`}
                name="visitDate"
                type="date"
                min={getTodayIsoDate()}
                aria-label="Preferred visit date"
                className={`field__input ${errors.visitDate ? 'field__input--invalid' : ''}`}
                value={values.visitDate}
                onChange={handleFieldChange('visitDate')}
              />
              {errors.visitDate && <span className="field__error">{errors.visitDate}</span>}
            </div>
          </div>

          <div className="lead-form__inline-bottom">
            <div className="challenge-box">
              <label className="challenge-box__prompt" htmlFor={`${formId}-challenge`}>
                Quick check: {challenge.question}
              </label>
              <div className="challenge-box__controls">
                <input
                  id={`${formId}-challenge`}
                  name="challengeAnswer"
                  type="text"
                  inputMode="numeric"
                  autoComplete="off"
                  className={`challenge-box__input ${errors.challengeAnswer ? 'field__input--invalid' : ''}`}
                  placeholder="Ans"
                  value={values.challengeAnswer}
                  onChange={handleFieldChange('challengeAnswer')}
                  required
                />
                <button
                  type="button"
                  className="challenge-box__refresh"
                  onClick={handleRefreshChallenge}
                  aria-label="New quick check question"
                >
                  ↻
                </button>
              </div>
            </div>

            <label className="consent" htmlFor={`${formId}-consent`} style={{ flex: 1, minWidth: '210px' }}>
              <input
                id={`${formId}-consent`}
                name="consent"
                type="checkbox"
                className="consent__checkbox"
                checked={values.consent}
                onChange={handleFieldChange('consent')}
                required
              />
              <span>
                I agree to be contacted regarding my enquiry (<a href="#privacy-policy">Privacy Policy</a>).
              </span>
            </label>
          </div>
          {(errors.challengeAnswer || errors.consent) && (
            <div className="field__error">
              {errors.challengeAnswer || errors.consent}
            </div>
          )}

          <button type="submit" className="btn btn--primary btn--full" disabled={status === 'submitting'}>
            <span>{status === 'submitting' ? 'Scheduling…' : submitLabel}</span>
            {status !== 'submitting' && <IconArrowRight size={15} />}
          </button>
        </>
      ) : (
        <>
          <div className="field">
            <label className="sr-only" htmlFor={`${formId}-name`}>Full name</label>
            <div className="field__input-wrap">
              {showIcons && <span className="field__icon"><IconUser size={15} /></span>}
              <input
                id={`${formId}-name`}
                name="name"
                type="text"
                autoComplete="name"
                className={`field__input ${showIcons ? 'field__input--with-icon' : ''} ${errors.name ? 'field__input--invalid' : ''}`}
                placeholder="Full Name"
                value={values.name}
                onChange={handleFieldChange('name')}
                aria-invalid={Boolean(errors.name)}
                required
              />
            </div>
            {errors.name && <span className="field__error">{errors.name}</span>}
          </div>

          <div className="field">
            <label className="sr-only" htmlFor={`${formId}-phone`}>Mobile number</label>
            <div className="field__input-wrap">
              {showIcons && <span className="field__icon"><IconPhone size={15} /></span>}
              <input
                id={`${formId}-phone`}
                name="phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                className={`field__input ${showIcons ? 'field__input--with-icon' : ''} ${errors.phone ? 'field__input--invalid' : ''}`}
                placeholder="Mobile Number"
                value={values.phone}
                onChange={handleFieldChange('phone')}
                aria-invalid={Boolean(errors.phone)}
                required
              />
            </div>
            {errors.phone && <span className="field__error">{errors.phone}</span>}
          </div>

          <div className="field">
            <label className="sr-only" htmlFor={`${formId}-email`}>Email address</label>
            <div className="field__input-wrap">
              {showIcons && <span className="field__icon"><IconMail size={15} /></span>}
              <input
                id={`${formId}-email`}
                name="email"
                type="email"
                autoComplete="email"
                className={`field__input ${showIcons ? 'field__input--with-icon' : ''} ${errors.email ? 'field__input--invalid' : ''}`}
                placeholder="Email Address (Optional)"
                value={values.email}
                onChange={handleFieldChange('email')}
                aria-invalid={Boolean(errors.email)}
              />
            </div>
            {errors.email && <span className="field__error">{errors.email}</span>}
          </div>

          <div className="field">
            <label className="sr-only" htmlFor={`${formId}-config`}>Select unit type</label>
            <select
              id={`${formId}-config`}
              name="configuration"
              className="field__select"
              value={values.configuration}
              onChange={handleFieldChange('configuration')}
            >
              {CONFIGURATION_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>

          <div className="field">
            <div className="challenge-box">
              <label className="challenge-box__prompt" htmlFor={`${formId}-challenge`}>
                Quick check: {challenge.question}
              </label>
              <div className="challenge-box__controls">
                <input
                  id={`${formId}-challenge`}
                  name="challengeAnswer"
                  type="text"
                  inputMode="numeric"
                  autoComplete="off"
                  className={`challenge-box__input ${errors.challengeAnswer ? 'field__input--invalid' : ''}`}
                  placeholder="Ans"
                  value={values.challengeAnswer}
                  onChange={handleFieldChange('challengeAnswer')}
                  aria-invalid={Boolean(errors.challengeAnswer)}
                  required
                />
                <button
                  type="button"
                  className="challenge-box__refresh"
                  onClick={handleRefreshChallenge}
                  aria-label="Generate a new quick check question"
                  title="New question"
                >
                  ↻
                </button>
              </div>
            </div>
            {errors.challengeAnswer && (
              <span className="field__error">{errors.challengeAnswer}</span>
            )}
          </div>

          <div className="field">
            <label className="consent" htmlFor={`${formId}-consent`}>
              <input
                id={`${formId}-consent`}
                name="consent"
                type="checkbox"
                className="consent__checkbox"
                checked={values.consent}
                onChange={handleFieldChange('consent')}
                required
              />
              <span>
                I agree to be contacted regarding my enquiry. Read our{' '}
                <a href="#privacy-policy">Privacy Policy</a>.
              </span>
            </label>
            {errors.consent && <span className="field__error">{errors.consent}</span>}
          </div>

          <button type="submit" className="btn btn--primary btn--full" disabled={status === 'submitting'}>
            <span>{status === 'submitting' ? 'Submitting…' : submitLabel}</span>
            {status !== 'submitting' && <IconArrowRight size={15} />}
          </button>
        </>
      )}
    </form>
  );
}
