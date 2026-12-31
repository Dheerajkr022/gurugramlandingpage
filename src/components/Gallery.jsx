import React from 'react';
import { motion } from 'motion/react';

const bentoItems = [
  {
    id: 'bento-clubhouse-pool',
    title: 'Grand Clubhouse & Resort Pool',
    subtitle: 'Project architectural view',
    image: '/images/gallery/clubhouse-pool.jpg',
    alt: 'Grand clubhouse glowing at dusk beside a curved lagoon swimming pool and palm court',
  },
  {
    id: 'bento-play-skywalk',
    title: 'Play Park & Elevated Skywalk',
    subtitle: 'Project landscape view',
    image: '/images/gallery/play-park-skywalk.jpg',
    alt: 'Colorful children play area surrounded by landscaped trees and curved elevated skywalk',
  },
  {
    id: 'bento-water-pavilion',
    title: 'Water Curtain Pavilion',
    subtitle: 'Project architectural view',
    image: '/images/gallery/water-feature-arrival.jpg',
    alt: 'Curved elevated skywalk pavilion with cascading water curtain and tropical palms',
  },
  {
    id: 'bento-gardens',
    title: 'Central Landscaped Gardens',
    subtitle: 'Illustrative landscape architecture view',
    image: '/images/gallery/landscaped-gardens.jpg',
    alt: 'Expansive landscaped residential gardens with curved sandstone pathways',
  },
];

export default function Gallery({ onOpenLightbox }) {
  const marqueeItems = [...bentoItems, ...bentoItems];

  return (
    <section id="gallery" className="section section--sand">
      <div className="container">
        <div className="section-header section-header--split">
          <div>
            <span className="eyebrow">Architecture</span>
            <h2 className="section-heading">Architecture, landscape, and leisure</h2>
          </div>
          <p className="section-lead">
            A calm blend of contemporary stone architecture, mature landscape courts, and curated
            resident spaces.
          </p>
        </div>

        {/* Desktop & Tablet bento mosaic */}
        <motion.div
          className="bento-gallery"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <button
            type="button"
            className="bento-item"
            onClick={() => onOpenLightbox(bentoItems, 0, 'architecture_gallery')}
          >
            <img src={bentoItems[0].image} alt={bentoItems[0].alt} className="bento-item__img" loading="lazy" />
            <span className="bento-item__caption">{bentoItems[0].title}</span>
          </button>

          <div className="bento-center">
            <button
              type="button"
              className="bento-item"
              onClick={() => onOpenLightbox(bentoItems, 1, 'architecture_gallery')}
            >
              <img src={bentoItems[1].image} alt={bentoItems[1].alt} className="bento-item__img" loading="lazy" />
              <span className="bento-item__caption">{bentoItems[1].title}</span>
            </button>
            <button
              type="button"
              className="bento-item"
              onClick={() => onOpenLightbox(bentoItems, 2, 'architecture_gallery')}
            >
              <img src={bentoItems[2].image} alt={bentoItems[2].alt} className="bento-item__img" loading="lazy" />
              <span className="bento-item__caption">{bentoItems[2].title}</span>
            </button>
          </div>

          <button
            type="button"
            className="bento-item"
            onClick={() => onOpenLightbox(bentoItems, 3, 'architecture_gallery')}
          >
            <img src={bentoItems[3].image} alt={bentoItems[3].alt} className="bento-item__img" loading="lazy" />
            <span className="bento-item__caption">{bentoItems[3].title}</span>
          </button>
        </motion.div>

        {/* Mobile continuous horizontal slider */}
        <div className="bento-mobile-slider" aria-label="Architecture gallery slider">
          <div className="bento-mobile-track">
            {marqueeItems.map((item, idx) => (
              <button
                key={`${item.id}-${idx}`}
                type="button"
                className="bento-item bento-mobile-slide"
                onClick={() => onOpenLightbox(bentoItems, idx % bentoItems.length, 'architecture_gallery')}
                aria-hidden={idx >= bentoItems.length}
                tabIndex={idx >= bentoItems.length ? -1 : 0}
              >
                <img src={item.image} alt={item.alt} className="bento-item__img" loading="lazy" />
                <span className="bento-item__caption">{item.title}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
