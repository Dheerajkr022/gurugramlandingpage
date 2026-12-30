import React, { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import Header from './components/Header';
import Hero from './components/Hero';
import ProjectOverview from './components/ProjectOverview';
import ConfigurationCards from './components/ConfigurationCards';
import FloorPlanCards from './components/FloorPlanCards';
import Highlights from './components/Highlights';
import Amenities from './components/Amenities';
import Gallery from './components/Gallery';
import Location from './components/Location';
import WhyReserve from './components/WhyReserve';
import SiteVisit from './components/SiteVisit';
import Footer from './components/Footer';
import EnquiryModal from './components/EnquiryModal';
import Lightbox from './components/Lightbox';
import ScrollProgress from './components/ScrollProgress';
import ThankYouPage from './components/ThankYouPage';
import { captureAttribution, trackEvent } from './utils/tracking';

function isThankYouRoute() {
  if (typeof window === 'undefined') return false;
  return (
    window.location.pathname === '/thank-you' ||
    window.location.hash === '#thank-you'
  );
}

export default function App() {
  const [modalConfig, setModalConfig] = useState(null);
  const [lightboxState, setLightboxState] = useState(null);
  const [showThankYou, setShowThankYou] = useState(isThankYouRoute);
  const [lastSubmission, setLastSubmission] = useState(null);

  useEffect(() => {
    captureAttribution();
    const onPopState = () => setShowThankYou(isThankYouRoute());
    window.addEventListener('popstate', onPopState);
    window.addEventListener('hashchange', onPopState);
    return () => {
      window.removeEventListener('popstate', onPopState);
      window.removeEventListener('hashchange', onPopState);
    };
  }, []);

  const handleLeadSuccess = useCallback((payload) => {
    setLastSubmission(payload || null);
    setModalConfig(null);
    setShowThankYou(true);
    window.history.pushState({}, '', '/thank-you');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleBackHome = useCallback(() => {
    setShowThankYou(false);
    window.history.pushState({}, '', '/');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleOpenEnquiry = useCallback((config) => {
    trackEvent('enquiry_cta_click', {
      source: config.source || 'unknown',
      enquiry_type: config.enquiryType || 'callback',
      configuration: config.initialConfiguration || '',
    });
    trackEvent('lead_form_open', {
      source: config.source || 'unknown',
      enquiry_type: config.enquiryType || 'callback',
    });
    setModalConfig(config);
  }, []);

  const handleCloseEnquiry = useCallback(() => {
    setModalConfig(null);
  }, []);

  const handleOpenLightbox = useCallback((items, index, source) => {
    trackEvent('gallery_open', {
      source,
      item_id: items[index]?.id || 'unknown',
    });
    setLightboxState({ items, index });
  }, []);

  const handleCloseLightbox = useCallback(() => {
    setLightboxState(null);
  }, []);

  const handleNavigateLightbox = useCallback((delta) => {
    setLightboxState((prev) => {
      if (!prev) return null;
      const nextIndex = (prev.index + delta + prev.items.length) % prev.items.length;
      return { ...prev, index: nextIndex };
    });
  }, []);

  if (showThankYou) {
    return (
      <MotionConfig reducedMotion="user">
        <ThankYouPage submission={lastSubmission} onBackHome={handleBackHome} />
      </MotionConfig>
    );
  }

  return (
    <MotionConfig reducedMotion="user">
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>

      <ScrollProgress />
      <Header onOpenEnquiry={handleOpenEnquiry} />

      <main id="main-content">
        <Hero onOpenEnquiry={handleOpenEnquiry} onLeadSuccess={handleLeadSuccess} />
        <ProjectOverview onOpenEnquiry={handleOpenEnquiry} />
        <ConfigurationCards onOpenEnquiry={handleOpenEnquiry} />
        <FloorPlanCards onOpenEnquiry={handleOpenEnquiry} />
        <Highlights />
        <Amenities onOpenLightbox={handleOpenLightbox} />
        <Gallery onOpenLightbox={handleOpenLightbox} />
        <Location onOpenEnquiry={handleOpenEnquiry} />
        <WhyReserve />
        <SiteVisit onLeadSuccess={handleLeadSuccess} />
      </main>

      <Footer />

      <EnquiryModal
        config={modalConfig}
        onClose={handleCloseEnquiry}
        onLeadSuccess={handleLeadSuccess}
      />
      <Lightbox
        state={lightboxState}
        onClose={handleCloseLightbox}
        onNavigate={handleNavigateLightbox}
      />
    </MotionConfig>
  );
}
