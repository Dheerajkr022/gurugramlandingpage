import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';

export default function Lightbox({ state, onClose, onNavigate }) {
  useEffect(() => {
    if (!state) return;

    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowRight') onNavigate(1);
      if (event.key === 'ArrowLeft') onNavigate(-1);
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [state, onClose, onNavigate]);

  const current = state ? state.items[state.index] : null;

  return (
    <AnimatePresence>
      {state && current && (
        <motion.div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={current.title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <motion.div
            className="lightbox-panel"
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="lightbox-image-wrap">
              <img src={current.image} alt={current.alt} className="lightbox-img" />
            </div>

            <div className="lightbox-bar">
              <div>
                <div className="lightbox-caption">{current.title}</div>
                {(current.subtitle || current.description) && (
                  <div className="lightbox-sub">
                    {current.subtitle || current.description}
                  </div>
                )}
              </div>

              <div className="lightbox-controls">
                {state.items.length > 1 && (
                  <>
                    <button
                      type="button"
                      className="lightbox-btn"
                      onClick={() => onNavigate(-1)}
                      aria-label="Previous image"
                    >
                      ←
                    </button>
                    <button
                      type="button"
                      className="lightbox-btn"
                      onClick={() => onNavigate(1)}
                      aria-label="Next image"
                    >
                      →
                    </button>
                  </>
                )}
                <button
                  type="button"
                  className="lightbox-btn"
                  onClick={onClose}
                  aria-label="Close gallery viewer"
                >
                  ×
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
