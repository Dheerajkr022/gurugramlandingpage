import React, { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import LeadForm from './LeadForm';

export default function EnquiryModal({ config, onClose, onLeadSuccess }) {
  const panelRef = useRef(null);
  const previousFocusRef = useRef(null);

  useEffect(() => {
    if (!config) return;
    previousFocusRef.current = document.activeElement;

    const timer = window.setTimeout(() => {
      if (panelRef.current) {
        const firstFocusable = panelRef.current.querySelector(
          'button, [href], input, select, textarea'
        );
        if (firstFocusable) firstFocusable.focus();
      }
    }, 30);

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
      if (previousFocusRef.current && typeof previousFocusRef.current.focus === 'function') {
        previousFocusRef.current.focus();
      }
    };
  }, [config, onClose]);

  return (
    <AnimatePresence>
      {config && (
        <motion.div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="enquiry-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <motion.div
            ref={panelRef}
            className="modal-panel"
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          >
            <button
              type="button"
              className="modal-close"
              onClick={onClose}
              aria-label="Close enquiry dialog"
            >
              ×
            </button>
            <h2 id="enquiry-modal-title" className="modal-title">
              {config.title || 'Enquire Now'}
            </h2>
            {config.subtitle && <p className="modal-subtitle">{config.subtitle}</p>}

            <LeadForm
              source={config.source || 'modal_form'}
              enquiryType={config.enquiryType || 'callback'}
              initialConfiguration={config.initialConfiguration || ''}
              submitLabel={config.submitLabel || 'Request Project Details'}
              onSuccess={onLeadSuccess}
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
