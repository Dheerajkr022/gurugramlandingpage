import React from 'react';
import { motion } from 'motion/react';
import { projectContent } from '../data/projectContent';
import { FloorPlanSchematic, IconArrowRight, IconLock } from './Icons';

const variantMap = {
  'plan-3-bhk': '3bhk',
  'plan-3-bhk-u': '3bhk-u',
  'plan-4-bhk-u': '4bhk-u',
};

function PlanCard({ plan, onOpen }) {
  return (
    <article className="plan-card">
      <div className="plan-card__preview">
        <div className="plan-card__schematic-blur" aria-hidden="true">
          <FloorPlanSchematic variant={variantMap[plan.id] || '3bhk'} />
          <span className="plan-card__disclaimer">
            Indicative schematic · Official drawing on request
          </span>
        </div>

        <button
          type="button"
          className="plan-card__lock-overlay"
          onClick={() => onOpen(plan)}
          aria-label={`Unlock ${plan.title}`}
        >
          <span className="plan-card__lock-badge">
            <IconLock size={20} />
          </span>
          <span className="plan-card__lock-label">Unlock Floor Plan</span>
        </button>
      </div>

      <div className="plan-card__body">
        <div>
          <h3 className="plan-card__title">{plan.title}</h3>
          <p className="plan-card__meta">{plan.meta}</p>
        </div>

        <button
          type="button"
          className="btn btn--primary btn--sm btn--full"
          onClick={() => onOpen(plan)}
        >
          <IconLock size={14} />
          <span>Unlock Plan</span>
          <IconArrowRight size={14} />
        </button>
      </div>
    </article>
  );
}

export default function FloorPlanCards({ onOpenEnquiry }) {
  const { floorPlans } = projectContent;

  const openPlanForm = (plan) => {
    onOpenEnquiry({
      title: `Unlock ${plan.title}`,
      subtitle:
        'Enter your details to unlock the approved, legible layout drawing for your selected residence type.',
      source: `floor_plan_${plan.id}`,
      enquiryType: 'floor_plan',
      initialConfiguration: plan.configuration,
      submitLabel: 'Unlock Floor Plan',
    });
  };

  // Duplicate list for seamless infinite mobile marquee
  const marqueePlans = [...floorPlans.items, ...floorPlans.items];

  return (
    <section id="floor-plans" className="section section--ivory">
      <div className="container">
        <div className="section-header section-header--split">
          <div>
            <span className="eyebrow">{floorPlans.eyebrow}</span>
            <h2 className="section-heading">{floorPlans.title}</h2>
          </div>
          <p className="section-lead">{floorPlans.lead}</p>
        </div>

        {/* Desktop & Tablet 3-column grid */}
        <div className="plans-grid">
          {floorPlans.items.map((plan, idx) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.05, ease: [0.22, 1, 0.36, 1] }}
              style={{ display: 'flex' }}
            >
              <PlanCard plan={plan} onOpen={openPlanForm} />
            </motion.div>
          ))}
        </div>

        {/* Mobile continuous horizontal slider */}
        <div className="plans-mobile-slider" aria-label="Floor plan slider">
          <div className="plans-mobile-track">
            {marqueePlans.map((plan, idx) => (
              <div
                key={`${plan.id}-${idx}`}
                className="plans-mobile-slide"
                aria-hidden={idx >= floorPlans.items.length}
              >
                <PlanCard plan={plan} onOpen={openPlanForm} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
