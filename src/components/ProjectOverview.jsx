import React from 'react';
import { motion } from 'motion/react';
import { projectContent } from '../data/projectContent';
import { IconArrowRight } from './Icons';

function AnimatedAreaIcon() {
  return (
    <motion.svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <motion.polygon
        points="4 17 9 6 20 11 16 19 4 17"
        animate={{ pathLength: [0.25, 1, 1, 0.25], opacity: [0.55, 1, 1, 0.55] }}
        transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.line
        x1="4"
        y1="17"
        x2="20"
        y2="11"
        animate={{ opacity: [0.25, 0.9, 0.25] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.circle
        cx="9"
        cy="6"
        r="1.4"
        fill="currentColor"
        stroke="none"
        animate={{ scale: [0.8, 1.35, 0.8], opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
      />
    </motion.svg>
  );
}

function AnimatedTowersIcon() {
  return (
    <motion.svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <line x1="2" y1="21" x2="22" y2="21" />
      <motion.rect
        x="4"
        y="4"
        width="8"
        height="17"
        rx="1"
        animate={{ y: [0, -1.2, 0] }}
        transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.rect
        x="14"
        y="9"
        width="6"
        height="12"
        rx="1"
        animate={{ y: [0, -1.4, 0] }}
        transition={{ duration: 2.6, repeat: Infinity, delay: 0.45, ease: 'easeInOut' }}
      />
      <motion.line
        x1="6.5"
        y1="8"
        x2="9.5"
        y2="8"
        animate={{ opacity: [0.3, 1, 0.3] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.line
        x1="6.5"
        y1="12"
        x2="9.5"
        y2="12"
        animate={{ opacity: [0.3, 1, 0.3] }}
        transition={{ duration: 2, repeat: Infinity, delay: 0.35, ease: 'easeInOut' }}
      />
      <motion.line
        x1="6.5"
        y1="16"
        x2="9.5"
        y2="16"
        animate={{ opacity: [0.3, 1, 0.3] }}
        transition={{ duration: 2, repeat: Infinity, delay: 0.7, ease: 'easeInOut' }}
      />
    </motion.svg>
  );
}

function AnimatedGemIcon() {
  return (
    <motion.svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      animate={{ y: [0, -1.6, 0] }}
      transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
    >
      <polygon points="6 3 18 3 22 9 12 21 2 9 6 3" />
      <line x1="2" y1="9" x2="22" y2="9" />
      <motion.polyline
        points="12 21 8.5 9 10 3"
        animate={{ opacity: [0.45, 1, 0.45] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.polyline
        points="12 21 15.5 9 14 3"
        animate={{ opacity: [1, 0.45, 1] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
      />
    </motion.svg>
  );
}

const animatedStatIcons = [AnimatedAreaIcon, AnimatedTowersIcon, AnimatedGemIcon];

export default function ProjectOverview({ onOpenEnquiry }) {
  const { overview } = projectContent;

  return (
    <section id="overview" className="section section--ivory">
      <div className="container overview-grid">
        <motion.div
          className="overview__media-wrap"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="overview__media">
            <img
              src={overview.image}
              alt={overview.imageAlt}
              className="overview__img"
              loading="lazy"
              width="800"
              height="720"
            />
          </div>
        </motion.div>

        <motion.div
          className="overview__copy"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="eyebrow">The Vision</span>
          <h2 className="section-heading">{overview.title}</h2>
          <p className="overview__text overview__text--desktop">{overview.description}</p>
          <p className="overview__text overview__text--mobile">
            A calm residential enclave in Sector 88A, Gurugram featuring thoughtfully planned
            homes, landscaped greens, and curated amenities.
          </p>

          <div className="overview__stats">
            {overview.stats.map((stat, idx) => {
              const StatIcon = animatedStatIcons[idx] || AnimatedGemIcon;
              return (
                <div key={stat.label} className="overview__stat">
                  <span className="overview__stat-icon">
                    <StatIcon />
                  </span>
                  <div>
                    <div className="overview__stat-value">{stat.value}</div>
                    <div className="overview__stat-label">{stat.label}</div>
                  </div>
                </div>
              );
            })}
          </div>

          <button
            type="button"
            className="btn btn--primary"
            onClick={() =>
              onOpenEnquiry({
                title: 'Explore the Project',
                subtitle:
                  'Share your contact details to request the official brochure and verified specifications.',
                source: 'overview_brochure_cta',
                enquiryType: 'brochure',
                submitLabel: 'Download Brochure',
              })
            }
          >
            <span>Explore the Project</span>
            <IconArrowRight size={15} />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
