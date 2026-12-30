import React from 'react';
import { motion } from 'motion/react';

const whyPoints = [
  '8 Acres Land Parcel',
  '5 Iconic Towers',
  'G+38/40 Floors',
  'Ultra-Luxury 3, 3 BHK + U & 4 BHK + U',
  'Direct Dwarka Expressway Access',
  '75 m from Upper Dwarka Expressway',
  '200 m from Dwarka Expressway',
  '5 mins to Cyber City & NH-8',
  'Close to Global City & Vision City',
  'Resort-Style Central Lagoon',
  'Smart Home Features & EV Charging',
  'Architectural Excellence with Premium Construction Quality',
];

function SparkIcon() {
  return (
    <motion.svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="currentColor"
      className="why-card__spark"
      aria-hidden="true"
      animate={{ scale: [0.92, 1.15, 0.92], opacity: [0.8, 1, 0.8] }}
      transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
    >
      <path d="M12 2L14.4 9.6L22 12L14.4 14.4L12 22L9.6 14.4L2 12L9.6 9.6L12 2Z" />
    </motion.svg>
  );
}

export default function WhyReserve() {
  return (
    <section id="why-reserve" className="section section--forest">
      <div className="container">
        <div className="why-header">
          <span className="why-eyebrow">Why Premium Property Reserve?</span>
          <h2 className="why-heading">A Lifestyle Without Compromise</h2>
        </div>

        <div className="why-grid">
          {whyPoints.map((text, idx) => (
            <motion.div
              key={text}
              className="why-card"
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.38, delay: idx * 0.03, ease: [0.22, 1, 0.36, 1] }}
            >
              <SparkIcon />
              <span className="why-card__text">{text}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
