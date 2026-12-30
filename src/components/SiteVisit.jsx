import React from 'react';
import { motion } from 'motion/react';
import { projectContent } from '../data/projectContent';
import LeadForm from './LeadForm';

export default function SiteVisit({ onLeadSuccess }) {
  const { siteVisit } = projectContent;

  return (
    <section id="site-visit" className="section section--ivory">
      <div className="container">
        <motion.div
          className="site-visit-strip"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="site-visit-strip__media">
            <img
              src={siteVisit.image}
              alt={siteVisit.imageAlt}
              className="site-visit-strip__img"
              loading="lazy"
            />
          </div>

          <div className="site-visit-strip__body">
            <span className="eyebrow" style={{ marginBottom: '0.35rem' }}>
              Take the Next Step
            </span>
            <h2 className="site-visit-strip__heading">Book a Site Visit Today</h2>
            <p className="site-visit-strip__sub">
              Experience the residences, amenities, and surroundings in person.
            </p>

            <LeadForm
              source="site_visit_form"
              enquiryType="site_visit"
              showVisitDate
              layout="inline"
              submitLabel="Schedule a Visit"
              onSuccess={onLeadSuccess}
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
