import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { IconArrowLeft, IconArrowRight } from './Icons';

const carouselSpaces = [
  {
    id: 'space-clubhouse-pool',
    num: '01',
    tag: 'Grand Clubhouse',
    title: 'Clubhouse & Resort Pool',
    description: 'Signature glass-framed clubhouse overlooking palm-lined lagoon waters and illuminated decks.',
    subtitle: 'Project architectural view',
    image: '/images/gallery/clubhouse-pool.jpg',
    alt: 'Grand clubhouse glowing at dusk beside a curved lagoon swimming pool and palm court',
  },
  {
    id: 'space-play-skywalk',
    num: '02',
    tag: 'Family & Recreation',
    title: 'Play Park & Skywalk',
    description: 'Vibrant children’s play park nestled inside lush landscaped courts along the elevated walkway.',
    subtitle: 'Project landscape view',
    image: '/images/gallery/play-park-skywalk.jpg',
    alt: 'Colorful children play area surrounded by landscaped trees and curved elevated skywalk',
  },
  {
    id: 'space-water-pavilion',
    num: '03',
    tag: 'Signature Arrival',
    title: 'Water Curtain Pavilion',
    description: 'Curved architectural skywalk with cascading rain-curtain water feature and palm-framed courtyard.',
    subtitle: 'Project architectural view',
    image: '/images/gallery/water-feature-arrival.jpg',
    alt: 'Curved elevated skywalk pavilion with cascading water curtain and tropical palms',
  },
  {
    id: 'space-pool',
    num: '04',
    tag: 'Outdoor Leisure',
    title: 'Swimming Pool & Deck',
    description: 'Calm lap pool lined with honed warm stone decking, teak loungers, and lush shade.',
    subtitle: 'Illustrative outdoor leisure view',
    image: '/images/amenities/pool.jpg',
    alt: 'Outdoor swimming pool surrounded by teak loungers and landscaped gardens',
  },
  {
    id: 'space-lounge',
    num: '05',
    tag: 'Interior Sanctuary',
    title: 'Private Residents’ Lounge',
    description: 'Sunlit lounge facing green courts—designed for quiet conversation and downtime.',
    subtitle: 'Illustrative interior architectural view',
    image: '/images/project/site-visit-lounge.jpg',
    alt: 'Private architectural lounge overlooking sunlit green courtyard',
  },
  {
    id: 'space-gym',
    num: '06',
    tag: 'Wellness & Movement',
    title: 'Fitness Studio',
    description: 'Daylit boutique gymnasium framed by floor-to-ceiling views of landscaped lawns.',
    subtitle: 'Illustrative wellness space view',
    image: '/images/amenities/gym.jpg',
    alt: 'Bright residents gymnasium facing landscaped garden courts',
  },
];

export default function Amenities({ onOpenLightbox }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const current = carouselSpaces[activeIndex];

  useEffect(() => {
    if (isPaused) return undefined;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % carouselSpaces.length);
    }, 2000);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + carouselSpaces.length) % carouselSpaces.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % carouselSpaces.length);
  };

  return (
    <section id="spaces" className="section section--ivory">
      <div className="container">
        <div className="carousel-header">
          <div>
            <span className="eyebrow">Gallery</span>
            <h2 className="section-heading">Spaces designed for everyday rejuvenation</h2>
          </div>

          <div className="carousel-controls" aria-label="Gallery navigation">
            <span className="spaces-counter">
              {current.num} / 0{carouselSpaces.length}
            </span>
            <button
              type="button"
              className="carousel-btn"
              onClick={handlePrev}
              aria-label="Show previous space"
            >
              <IconArrowLeft size={17} />
            </button>
            <button
              type="button"
              className="carousel-btn carousel-btn--primary"
              onClick={handleNext}
              aria-label="Show next space"
            >
              <IconArrowRight size={17} />
            </button>
          </div>
        </div>

        <div
          className="spaces-showcase"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <button
            type="button"
            className="spaces-stage"
            onClick={() => onOpenLightbox(carouselSpaces, activeIndex, 'spaces_showcase')}
            aria-label={`Expand ${current.title}`}
          >
            <AnimatePresence initial={false}>
              <motion.img
                key={current.id}
                src={current.image}
                alt={current.alt}
                className="spaces-stage__img"
                initial={{ opacity: 0, scale: 1.03 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              />
            </AnimatePresence>

            <div className="spaces-stage__scrim" aria-hidden="true" />

            <AnimatePresence mode="wait">
              <motion.div
                key={`${current.id}-caption`}
                className="spaces-stage__caption"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              >
                <span className="spaces-stage__pill">
                  {current.num} · {current.tag}
                </span>
                <h3 className="spaces-stage__title">{current.title}</h3>
                <p className="spaces-stage__desc">{current.description}</p>
              </motion.div>
            </AnimatePresence>

            <span className="spaces-stage__expand" aria-hidden="true">
              View Fullsize ↗
            </span>
          </button>

          <div className="spaces-rail" role="tablist" aria-label="Select a space to preview">
            {carouselSpaces.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`spaces-rail__item ${isActive ? 'spaces-rail__item--active' : ''}`}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onFocus={() => setActiveIndex(idx)}
                  onClick={() => setActiveIndex(idx)}
                >
                  <div className="spaces-rail__thumb">
                    <img src={item.image} alt="" loading="lazy" />
                  </div>
                  <div className="spaces-rail__meta">
                    <span className="spaces-rail__num">
                      {item.num} · {item.tag}
                    </span>
                    <span className="spaces-rail__title">{item.title}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
