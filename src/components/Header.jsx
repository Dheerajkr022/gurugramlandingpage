import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { projectContent } from '../data/projectContent';
import { IconPhone } from './Icons';

export default function Header({ onOpenEnquiry }) {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState('overview');
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = projectContent.nav.map((n) => n.id);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        });
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0.01 }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    if (menuOpen) window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  return (
    <>
      <header className={`site-header ${scrolled || menuOpen ? 'site-header--scrolled' : ''}`}>
        <div className="container header-inner">
          <a href="#top" className="brand-mark" aria-label={projectContent.brand.projectName}>
            <span className="brand-mark__name">Premium</span>
            <span className="brand-mark__sub">Property Reserve</span>
          </a>

          <nav className="desktop-nav" aria-label="Primary navigation">
            {projectContent.nav.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`desktop-nav__link ${
                  activeId === item.id ? 'desktop-nav__link--active' : ''
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="header-actions">
            <button
              type="button"
              className={`btn btn--sm header-cta-desktop ${
                scrolled || menuOpen ? 'btn--primary' : 'btn--ivory'
              }`}
              onClick={() =>
                onOpenEnquiry({
                  title: 'Enquire Now',
                  subtitle:
                    'Share your details and our project team will reach out with verified information.',
                  source: 'header_cta',
                  enquiryType: 'callback',
                  submitLabel: 'Request a Callback',
                })
              }
            >
              <IconPhone size={14} />
              <span>Enquire Now</span>
            </button>

            <button
              type="button"
              className="mobile-menu-toggle"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              onClick={() => setMenuOpen((open) => !open)}
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                aria-hidden="true"
              >
                {menuOpen ? (
                  <>
                    <line x1="6" y1="6" x2="18" y2="18" />
                    <line x1="6" y1="18" x2="18" y2="6" />
                  </>
                ) : (
                  <>
                    <line x1="4" y1="7" x2="20" y2="7" />
                    <line x1="4" y1="12" x2="20" y2="12" />
                    <line x1="4" y1="17" x2="20" y2="17" />
                  </>
                )}
              </svg>
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-navigation"
            className="mobile-drawer"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          >
            <nav className="mobile-drawer__nav" aria-label="Mobile navigation">
              {projectContent.nav.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className="mobile-drawer__link"
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </a>
              ))}
            </nav>
            <button
              type="button"
              className="btn btn--primary btn--full"
              onClick={() => {
                setMenuOpen(false);
                onOpenEnquiry({
                  title: 'Enquire Now',
                  subtitle:
                    'Share your details and our project team will get back to you with verified information.',
                  source: 'mobile_menu_cta',
                  enquiryType: 'callback',
                  submitLabel: 'Request a Callback',
                });
              }}
            >
              Request a Callback
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="mobile-sticky-bar" role="region" aria-label="Quick enquiry actions">
        {/* Minimalist cream-white bunny perched neatly above Enquire Now on mobile */}
        <div className="mobile-bunny" aria-hidden="true">
          <span className="mobile-bunny__pill">
            Tap to Enquire <span className="mobile-bunny__arrow">↓</span>
          </span>
          <svg viewBox="0 0 104 114" width="52" height="57" fill="none" className="mobile-bunny__svg">
            <defs>
              <radialGradient id="mbFurBody" cx="38%" cy="30%" r="72%">
                <stop offset="0%" stopColor="#fffdf9" />
                <stop offset="56%" stopColor="#f2eade" />
                <stop offset="100%" stopColor="#d9cbb7" />
              </radialGradient>
              <radialGradient id="mbFurHead" cx="40%" cy="28%" r="70%">
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="58%" stopColor="#f4ece2" />
                <stop offset="100%" stopColor="#dccfbe" />
              </radialGradient>
              <linearGradient id="mbEarOuter" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#fffdf9" />
                <stop offset="100%" stopColor="#dfd2c0" />
              </linearGradient>
              <linearGradient id="mbEarInner" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#e8d2bc" />
                <stop offset="100%" stopColor="#cfb39a" />
              </linearGradient>
              <linearGradient id="mbCollar" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#094633" />
                <stop offset="50%" stopColor="#0f6b4f" />
                <stop offset="100%" stopColor="#073628" />
              </linearGradient>
              <radialGradient id="mbBlush" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#e8b8a4" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#e8b8a4" stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* Ears */}
            <g className="mobile-bunny__ear-left">
              <ellipse cx="41" cy="24" rx="7.6" ry="19" transform="rotate(-10 41 24)" fill="url(#mbEarOuter)" stroke="#d3c4b0" strokeWidth="0.7" />
              <ellipse cx="41.5" cy="25" rx="3.9" ry="12.8" transform="rotate(-10 41.5 25)" fill="url(#mbEarInner)" />
            </g>
            <g className="mobile-bunny__ear-right">
              <ellipse cx="63" cy="24" rx="7.6" ry="19" transform="rotate(10 63 24)" fill="url(#mbEarOuter)" stroke="#d3c4b0" strokeWidth="0.7" />
              <ellipse cx="62.5" cy="25" rx="3.9" ry="12.8" transform="rotate(10 62.5 25)" fill="url(#mbEarInner)" />
            </g>

            {/* Seated body */}
            <path
              d="M29 88C29 70 39 58 52 58C65 58 75 70 75 88C75 101 67 108 52 108C37 108 29 101 29 88Z"
              fill="url(#mbFurBody)"
              stroke="#d5c6b2"
              strokeWidth="0.8"
            />
            <path d="M37 65C45 70 59 70 67 65" stroke="url(#mbCollar)" strokeWidth="5" strokeLinecap="round" />
            <circle cx="52" cy="71.5" r="3.4" fill="#d8be8a" stroke="#9e804c" strokeWidth="0.6" />

            {/* Head */}
            <ellipse cx="52" cy="48" rx="21" ry="18" fill="url(#mbFurHead)" stroke="#d5c6b2" strokeWidth="0.8" />
            <ellipse cx="40" cy="53" rx="4.5" ry="2.6" fill="url(#mbBlush)" />
            <ellipse cx="64" cy="53" rx="4.5" ry="2.6" fill="url(#mbBlush)" />
            <circle cx="45" cy="47" r="2.6" fill="#1c2420" />
            <circle cx="46" cy="45.9" r="0.9" fill="#ffffff" />
            <circle cx="59" cy="47" r="2.6" fill="#1c2420" />
            <circle cx="60" cy="45.9" r="0.9" fill="#ffffff" />
            <ellipse cx="52" cy="51.5" rx="2.3" ry="1.6" fill="#c9a18e" />
            <path d="M49.5 54.6C50.6 56.2 53.4 56.2 54.5 54.6" stroke="#8e7868" strokeWidth="1" strokeLinecap="round" />

            {/* Two clean symmetrical perched paws */}
            <ellipse cx="40" cy="106" rx="8" ry="5.2" fill="url(#mbFurHead)" stroke="#d5c6b2" strokeWidth="0.7" />
            <ellipse cx="64" cy="106" rx="8" ry="5.2" fill="url(#mbFurHead)" stroke="#d5c6b2" strokeWidth="0.7" />
          </svg>
        </div>

        <button
          type="button"
          className="btn btn--outline btn--sm"
          onClick={() =>
            onOpenEnquiry({
              title: 'Download Project Brochure',
              subtitle: 'Enter your contact details to request the official project brochure.',
              source: 'mobile_sticky_brochure',
              enquiryType: 'brochure',
              submitLabel: 'Request Brochure',
            })
          }
        >
          Brochure
        </button>
        <button
          type="button"
          className="btn btn--primary btn--sm"
          onClick={() =>
            onOpenEnquiry({
              title: 'Enquire Now',
              subtitle: 'Speak with the project sales team for availability, floor plans, and pricing.',
              source: 'mobile_sticky_enquire',
              enquiryType: 'callback',
              submitLabel: 'Request a Callback',
            })
          }
        >
          Enquire Now
        </button>
      </div>
    </>
  );
}
