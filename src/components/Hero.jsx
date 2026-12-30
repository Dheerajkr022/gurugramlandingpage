import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { projectContent } from '../data/projectContent';
import { IconBuilding, IconDownload, IconGem, IconLeaf } from './Icons';
import LeadForm from './LeadForm';

export default function Hero({ onOpenEnquiry, onLeadSuccess }) {
  const { hero } = projectContent;
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '10%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.06]);

  return (
    <section
      ref={heroRef}
      id="top"
      className="hero"
      aria-label="Premium Property Reserve introduction"
    >
      <div className="hero__media">
        <motion.img
          src={hero.image}
          alt={hero.imageAlt}
          className="hero__img"
          fetchPriority="high"
          style={{ y: bgY, scale: bgScale }}
          initial={{ opacity: 0.92 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        />
        <div className="hero__scrim" aria-hidden="true" />
      </div>

      <div className="container hero__inner">
        <motion.div
          className="hero__content"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="hero__eyebrow">{hero.eyebrow} · {hero.location}</span>
          <h1 className="hero__title">{hero.title}</h1>
          <p className="hero__description">{hero.description}</p>

          <div className="hero__pillars" aria-label="Project pillars">
            <div className="hero__pillar">
              <span className="hero__pillar-icon"><IconLeaf size={26} /></span>
              <span className="hero__pillar-text">Lush Landscapes</span>
            </div>
            <div className="hero__pillar">
              <span className="hero__pillar-icon"><IconBuilding size={26} /></span>
              <span className="hero__pillar-text">Low-Density Living</span>
            </div>
            <div className="hero__pillar">
              <span className="hero__pillar-icon"><IconGem size={24} /></span>
              <span className="hero__pillar-text">Premium Residences</span>
            </div>
          </div>

          <div className="hero__highlights" role="list" aria-label="Featured highlights">
            <div className="hero__highlight-item" role="listitem">
              <span className="hero__highlight-label">Grand Clubhouse</span>
              <span className="hero__highlight-value">1 Lac Sq. ft.</span>
            </div>
            <div className="hero__highlight-item" role="listitem">
              <span className="hero__highlight-label">Payment Plan</span>
              <span className="hero__highlight-value">25:25:25:25</span>
            </div>
          </div>

          <div className="hero__actions">
            <button
              type="button"
              className="btn btn--ivory"
              onClick={() =>
                onOpenEnquiry({
                  title: 'Download Project Brochure',
                  subtitle:
                    'Enter your contact details to request the official project brochure and specs.',
                  source: 'hero_brochure_cta',
                  enquiryType: 'brochure',
                  submitLabel: 'Download Brochure',
                })
              }
            >
              <span>Download Brochure</span>
              <IconDownload size={15} />
            </button>
            <button
              type="button"
              className="btn btn--outline-light"
              onClick={() =>
                onOpenEnquiry({
                  title: 'Request a Callback',
                  subtitle:
                    'Leave your contact details and our project team will call you at a convenient time.',
                  source: 'hero_primary_cta',
                  enquiryType: 'callback',
                  submitLabel: 'Request a Callback',
                })
              }
            >
              {hero.primaryCta}
            </button>
          </div>
        </motion.div>

        <motion.aside
          className="hero__form-card"
          aria-label="Project enquiry form"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        >
          <h2 className="hero__form-title">Register Your Interest</h2>
          <p className="hero__form-sub">
            Get verified details, floor plans &amp; pricing.
          </p>
          <LeadForm
            source="hero_form"
            enquiryType="project_details"
            submitLabel="Enquire Now"
            showIcons
            onSuccess={onLeadSuccess}
          />
        </motion.aside>
      </div>
    </section>
  );
}
