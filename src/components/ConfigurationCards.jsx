import React from 'react';
import { motion } from 'motion/react';
import { projectContent } from '../data/projectContent';
import { trackEvent } from '../utils/tracking';
import { IconArrowRight, IconBed, IconFlex } from './Icons';

function KeyEmblem() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="8" cy="12" r="4" />
      <path d="M12 12h9" />
      <path d="M18 12v3" />
      <path d="M21 12v2.5" />
    </svg>
  );
}

function ArchEmblem() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 21V11a7 7 0 0 1 14 0v10" />
      <path d="M9 21v-7a3 3 0 0 1 6 0v7" />
      <line x1="3" y1="21" x2="21" y2="21" />
    </svg>
  );
}

function CrownEmblem() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 18l1.5-10 5 4.5L12 5l2.5 7.5 5-4.5L21 18H3z" />
      <line x1="4" y1="21" x2="20" y2="21" />
    </svg>
  );
}

const configBeds = {
  '3-bhk': { beds: '3 Bedrooms', extra: 'Price on Request', icon: KeyEmblem },
  '3-bhk-u': { beds: '3 Bedrooms + U', extra: 'Price on Request', icon: ArchEmblem },
  '4-bhk-u': { beds: '4 Bedrooms + U', extra: 'Price on Request', icon: CrownEmblem },
};

export default function ConfigurationCards({ onOpenEnquiry }) {
  const { configurations } = projectContent;

  return (
    <section id="residences" className="section section--sand">
      <div className="container">
        <div className="section-header section-header--split">
          <div>
            <span className="eyebrow">{configurations.eyebrow}</span>
            <h2 className="section-heading">{configurations.title}</h2>
          </div>
          <p className="section-lead">{configurations.lead}</p>
        </div>

        <div className="config-grid">
          {configurations.items.map((item, idx) => {
            const meta = configBeds[item.id] || {
              beds: item.name,
              extra: item.priceLabel,
              icon: KeyEmblem,
            };
            const EmblemIcon = meta.icon;
            return (
              <motion.article
                key={item.id}
                className="config-card"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.05, ease: [0.22, 1, 0.36, 1] }}
              >
                <svg className="config-card__draw-border" aria-hidden="true">
                  <rect
                    x="1"
                    y="1"
                    rx="15"
                    ry="15"
                    pathLength="1"
                    style={{ width: 'calc(100% - 2px)', height: 'calc(100% - 2px)' }}
                  />
                </svg>

                <div>
                  <div className="config-card__top">
                    <span className="config-card__emblem">
                      <EmblemIcon />
                    </span>
                    <span className="config-card__num">{item.index}</span>
                  </div>

                  <h3 className="config-card__title">{item.name}</h3>
                  <p className="config-card__area">{item.area}</p>
                  <p className="config-card__desc">{item.description}</p>
                </div>

                <div>
                  <div className="config-card__meta-row">
                    <span className="config-card__meta-item">
                      <IconBed size={17} />
                      <span>{meta.beds}</span>
                    </span>
                    <span className="config-card__meta-item">
                      <IconFlex size={15} />
                      <span>{meta.extra}</span>
                    </span>
                  </div>

                  <button
                    type="button"
                    className="config-card__action"
                    onClick={() => {
                      trackEvent('configuration_select', {
                        configuration: item.name,
                        source: `config_card_${item.id}`,
                      });
                      onOpenEnquiry({
                        title: `${item.name} Price Breakup`,
                        subtitle: `Request the verified pricing sheet and area breakup for ${item.name} (${item.area}).`,
                        source: `config_card_${item.id}`,
                        enquiryType: 'price_breakup',
                        initialConfiguration: item.name,
                        submitLabel: 'Request Price Breakup',
                      });
                    }}
                  >
                    <span>{item.ctaLabel}</span>
                    <IconArrowRight size={15} />
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>

        <p className="meta-note" style={{ marginTop: '1.25rem', maxWidth: '82ch' }}>
          {configurations.footnote}
        </p>
      </div>
    </section>
  );
}
