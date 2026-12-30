import React from 'react';
import { motion } from 'motion/react';

function AnimatedPoolIcon() {
  return (
    <motion.svg
      width="26"
      height="26"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M8 11V6a2 2 0 0 1 4 0" />
      <path d="M14 11V6a2 2 0 0 1 4 0" />
      <line x1="8" y1="8.5" x2="14" y2="8.5" />
      <motion.path
        d="M2 14c1.7 1.6 3.3 1.6 5 0s3.3-1.6 5 0 3.3 1.6 5 0 3.3-1.6 5 0"
        animate={{ x: [-2.6, 2.6, -2.6] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.path
        d="M2 18.5c1.7 1.6 3.3 1.6 5 0s3.3-1.6 5 0 3.3 1.6 5 0 3.3-1.6 5 0"
        animate={{ x: [2.6, -2.6, 2.6] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
      />
    </motion.svg>
  );
}

function AnimatedGymIcon() {
  return (
    <motion.svg
      width="26"
      height="26"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      animate={{ y: [2, -3.5, 2], rotate: [-8, 8, -8] }}
      transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
    >
      <line x1="7" y1="12" x2="17" y2="12" />
      <rect x="4" y="7.5" width="3" height="9" rx="1" />
      <rect x="17" y="7.5" width="3" height="9" rx="1" />
      <line x1="2" y1="9.5" x2="2" y2="14.5" />
      <line x1="22" y1="9.5" x2="22" y2="14.5" />
    </motion.svg>
  );
}

function AnimatedLeafIcon() {
  return (
    <motion.svg
      width="26"
      height="26"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      style={{ transformOrigin: '4px 20px' }}
      animate={{ rotate: [-14, 14, -14], scale: [1, 1.08, 1] }}
      transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
    >
      <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
      <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
    </motion.svg>
  );
}

function AnimatedPlayIcon() {
  return (
    <motion.svg
      width="26"
      height="26"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {/* Left parent */}
      <circle cx="6.5" cy="7.5" r="2" />
      <path d="M3.5 19v-4.5a3 3 0 0 1 6 0V19" />
      {/* Right parent */}
      <circle cx="17.5" cy="7.5" r="2" />
      <path d="M14.5 19v-4.5a3 3 0 0 1 6 0V19" />
      {/* Child gently bouncing in center */}
      <motion.g
        animate={{ y: [0, -2.5, 0] }}
        transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
      >
        <circle cx="12" cy="11.5" r="1.6" stroke="#c4b08a" />
        <path d="M9.8 19v-2.6a2.2 2.2 0 0 1 4.4 0V19" stroke="#c4b08a" />
      </motion.g>
      {/* Subtle floating sparkle above family */}
      <motion.circle
        cx="12"
        cy="4.5"
        r="1.1"
        fill="#c4b08a"
        stroke="none"
        animate={{ scale: [0.7, 1.35, 0.7], opacity: [0.35, 1, 0.35] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
      />
    </motion.svg>
  );
}

function AnimatedClubIcon() {
  return (
    <motion.svg
      width="26"
      height="26"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      animate={{ scale: [1, 1.1, 1] }}
      transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
    >
      <path d="M3 10l9-6 9 6" />
      <path d="M5 10v10h14V10" />
      <motion.rect
        x="10"
        y="14"
        width="4"
        height="6"
        fill="#c4b08a"
        stroke="currentColor"
        animate={{ fillOpacity: [0.1, 0.85, 0.1] }}
        transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
      />
      <line x1="2" y1="20" x2="22" y2="20" />
    </motion.svg>
  );
}

function AnimatedShieldIcon() {
  return (
    <motion.svg
      width="26"
      height="26"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      animate={{ scale: [0.95, 1.12, 0.95] }}
      transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
    >
      <path d="M12 3l8 3v6c0 5-3.4 8.2-8 9-4.6-.8-8-4-8-9V6l8-3z" />
      <motion.polyline
        points="8.5 12 11 14.6 15.8 9.6"
        stroke="#c4b08a"
        strokeWidth="2"
        animate={{ pathLength: [0, 1, 1, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
      />
    </motion.svg>
  );
}

const amenityItems = [
  {
    num: '01',
    id: 'pool',
    icon: AnimatedPoolIcon,
    title: 'Swimming Pool',
    desc: 'Calm resort-style lap pool framed by honed stone decking and lush shade.',
  },
  {
    num: '02',
    id: 'gym',
    icon: AnimatedGymIcon,
    title: 'Fitness Centre',
    desc: 'Dedicated daylit residents’ gymnasium overlooking landscaped courts.',
  },
  {
    num: '03',
    id: 'gardens',
    icon: AnimatedLeafIcon,
    title: 'Landscaped Gardens',
    desc: 'Open central lawns, winding stone walkways, and mature canopy trees.',
  },
  {
    num: '04',
    id: 'kids',
    icon: AnimatedPlayIcon,
    title: 'Family & Play Areas',
    desc: 'Dedicated outdoor recreation zones crafted for relaxed family time.',
  },
  {
    num: '05',
    id: 'club',
    icon: AnimatedClubIcon,
    title: 'Barbeque & Spa Lounge',
    desc: 'Curated wellness sanctuary and evening social gathering pavilion.',
  },
  {
    num: '06',
    id: 'security',
    icon: AnimatedShieldIcon,
    title: 'Gated Community Access',
    desc: 'Controlled arrival experience with planned multi-tier security.',
  },
];

export default function Highlights() {
  return (
    <section id="amenities" className="section section--forest">
      <div className="container amenities-editorial">
        <motion.div
          className="amenities-editorial__intro"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="eyebrow eyebrow--light">Amenities</span>
          <h2 className="section-heading">A Lifestyle Without Compromise</h2>
          <p className="amenities-editorial__lead">
            Thoughtfully composed spaces for everyday restoration, movement, and quiet
            community living—all within the calm of a green residential enclave.
          </p>

          <div className="amenities-editorial__callout">
            <span className="amenities-editorial__callout-value">1 Lac Sq. ft.</span>
            <span className="amenities-editorial__callout-label">Grand Clubhouse</span>
          </div>
        </motion.div>

        <div className="amenities-editorial__grid">
          {amenityItems.map((item, idx) => {
            const TileIcon = item.icon;
            return (
              <motion.article
                key={item.id}
                className="amenity-ed-card"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.42, delay: idx * 0.05, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="amenity-ed-card__top">
                  <span className="amenity-ed-card__num">{item.num}</span>
                  <span className="amenity-ed-card__icon">
                    <TileIcon />
                  </span>
                </div>
                <h3 className="amenity-ed-card__title">{item.title}</h3>
                <p className="amenity-ed-card__desc">{item.desc}</p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
