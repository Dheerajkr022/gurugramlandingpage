import React from 'react';
import { motion } from 'motion/react';
import { projectContent } from '../data/projectContent';
import { IconArrowLeft, IconPin } from './Icons';

const enquiryLabels = {
  brochure: 'Project Brochure',
  floor_plan: 'Official Floor Plan',
  price_breakup: 'Price Breakup & Area Sheet',
  site_visit: 'Private Site Visit',
  location_details: 'Verified Location Pin',
  callback: 'Callback Request',
  project_details: 'Project Details',
};

export default function ThankYouPage({ submission, onBackHome }) {
  const { brand } = projectContent;
  const requestLabel =
    enquiryLabels[submission?.enquiry_type] || 'Project Enquiry';

  return (
    <div className="thankyou-page">
      <div className="thankyou-bg" aria-hidden="true" />

      <header className="thankyou-header">
        <div className="container thankyou-header__inner">
          <button
            type="button"
            className="brand-mark thankyou-brand-btn"
            onClick={onBackHome}
            aria-label={brand.projectName}
          >
            <span className="brand-mark__name">Premium</span>
            <span className="brand-mark__sub">Property Reserve</span>
          </button>

          <button type="button" className="btn btn--outline-light btn--sm" onClick={onBackHome}>
            <IconArrowLeft size={14} />
            <span>Back to Home</span>
          </button>
        </div>
      </header>

      <main className="thankyou-main">
        <div className="container">
          <motion.section
            className="thankyou-card"
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            aria-labelledby="thankyou-heading"
          >
            <div className="thankyou-medallion" aria-hidden="true">
              <svg width="34" height="34" viewBox="0 0 24 24" fill="none">
                <motion.circle
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="#c4b08a"
                  strokeWidth="1.5"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.65, ease: 'easeOut' }}
                />
                <motion.polyline
                  points="7.5 12.2 10.6 15.3 16.8 9"
                  stroke="#0f6b4f"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.5, delay: 0.35, ease: 'easeOut' }}
                />
              </svg>
            </div>

            <span className="thankyou-eyebrow">Enquiry Received</span>
            <h1 id="thankyou-heading" className="thankyou-title">
              Thank you{submission?.name ? `, ${submission.name.split(' ')[0]}` : ''}.
            </h1>
            <p className="thankyou-lead">
              We have received your request for <strong>{requestLabel}</strong>
              {submission?.configuration ? (
                <>
                  {' '}
                  regarding <strong>{submission.configuration}</strong>
                </>
              ) : null}
              . A senior representative from our team will reach out to you shortly.
            </p>

            <div className="thankyou-steps" role="list" aria-label="What happens next">
              <div className="thankyou-step" role="listitem">
                <span className="thankyou-step__num">01</span>
                <div>
                  <div className="thankyou-step__title">Request Logged</div>
                  <div className="thankyou-step__text">
                    Your preferences have been shared with the project advisory desk.
                  </div>
                </div>
              </div>

              <div className="thankyou-step" role="listitem">
                <span className="thankyou-step__num">02</span>
                <div>
                  <div className="thankyou-step__title">Personalised Call</div>
                  <div className="thankyou-step__text">
                    We will connect to answer your questions on layouts, floor options, and pricing.
                  </div>
                </div>
              </div>

              <div className="thankyou-step" role="listitem">
                <span className="thankyou-step__num">03</span>
                <div>
                  <div className="thankyou-step__title">Documents &amp; Visit</div>
                  <div className="thankyou-step__text">
                    Receive official floor plans and coordinate a private visit at Sector 88A.
                  </div>
                </div>
              </div>
            </div>

            <div className="thankyou-facts">
              <span>
                <IconPin size={14} /> {brand.location}
              </span>
              <span className="thankyou-facts__dot" aria-hidden="true">·</span>
              <span>1 Lac Sq. ft. Grand Clubhouse</span>
              <span className="thankyou-facts__dot" aria-hidden="true">·</span>
              <span>25:25:25:25 Payment Plan</span>
            </div>

            <div className="thankyou-actions">
              <button type="button" className="btn btn--primary" onClick={onBackHome}>
                <IconArrowLeft size={15} />
                <span>Return to Overview</span>
              </button>
            </div>
          </motion.section>
        </div>
      </main>

      <footer className="thankyou-footer">
        <div className="container thankyou-footer__inner">
          <span>{brand.projectName} · {brand.location}</span>
          <span>
            RERA: {brand.reraNumber} ·{' '}
            <a href={brand.reraPortalUrl} target="_blank" rel="noopener noreferrer">
              www.haryanarera.gov.in
            </a>
          </span>
        </div>
      </footer>
    </div>
  );
}
