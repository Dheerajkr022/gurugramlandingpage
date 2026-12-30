import React from 'react';
import { motion } from 'motion/react';
import { projectContent } from '../data/projectContent';
import {
  IconArrowRight,
  IconHospital,
  IconPin,
  IconPlane,
  IconRoad,
  IconTrain,
} from './Icons';

const destIcons = [IconRoad, IconTrain, IconPin, IconHospital, IconPlane];

export default function Location({ onOpenEnquiry }) {
  const { location } = projectContent;

  return (
    <section id="location" className="section section--ivory">
      <div className="container location-grid">
        <motion.div
          className="location-map"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <img
            src={location.mapImage}
            alt="Map showing Experion Sector 88A, Gurugram near Dwarka Expressway (NH 248BB), MVN Mall, and MVN Aero One"
            className="location-map__iframe"
            style={{ objectFit: 'cover', filter: 'none' }}
            loading="lazy"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="eyebrow">Location</span>
          <h2 className="section-heading">{location.title}</h2>
          <p className="section-lead">{location.lead}</p>

          <div className="connectivity-grid" aria-label="Key connectivity highlights">
            {location.destinations.map((dest, idx) => {
              const RowIcon = destIcons[idx] || IconPin;
              return (
                <div key={dest.place} className="connectivity-card">
                  <div className="connectivity-card__top">
                    <span className="connectivity-card__icon">
                      <RowIcon size={16} />
                    </span>
                    <span className="connectivity-card__badge">{dest.status}</span>
                  </div>
                  <div className="connectivity-card__place">{dest.place}</div>
                </div>
              );
            })}
          </div>

          <button
            type="button"
            className="btn btn--primary"
            onClick={() =>
              onOpenEnquiry({
                title: 'Get Location Details',
                subtitle:
                  'Request the verified project map pin, address, and current route estimates.',
                source: 'location_cta',
                enquiryType: 'location_details',
                submitLabel: 'View on Map',
              })
            }
          >
            <span>{location.ctaLabel}</span>
            <IconArrowRight size={15} />
          </button>

          <p className="meta-note" style={{ marginTop: '0.9rem' }}>
            {location.note}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
