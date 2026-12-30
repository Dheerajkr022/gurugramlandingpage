import React from 'react';
import { projectContent } from '../data/projectContent';
import { IconMail, IconPhone, IconPin } from './Icons';

export default function Footer() {
  const { brand, footer, nav } = projectContent;

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="footer-brand__name">{brand.projectName}</div>
            <p className="footer-brand__text">{footer.description}</p>
          </div>

          <div>
            <h3 className="footer-col__title">Quick Links</h3>
            <ul className="footer-col__list">
              {nav.map((item) => (
                <li key={item.id}>
                  <a href={`#${item.id}`}>{item.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="footer-col__title">Get in Touch</h3>
            <ul className="footer-col__list">
              {brand.contactPhone && (
                <li className="footer-col__row">
                  <IconPhone size={14} />
                  <a href={`tel:${brand.contactPhone}`}>{brand.contactPhone}</a>
                </li>
              )}
              {brand.contactEmail && (
                <li className="footer-col__row">
                  <IconMail size={14} />
                  <a href={`mailto:${brand.contactEmail}`}>{brand.contactEmail}</a>
                </li>
              )}
              <li className="footer-col__row">
                <IconPin size={14} />
                <span>{brand.location}</span>
              </li>
              <li>
                RERA Registration No.: <strong>{brand.reraNumber}</strong>
              </li>
              {brand.reraPortalUrl && (
                <li>
                  <a
                    href={brand.reraPortalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    www.haryanarera.gov.in
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-disclaimer">{footer.disclaimer}</p>
          <div className="footer-meta-row">
            <span>{footer.copyright}</span>
            <span className="footer-legal-links">
              <a id="privacy-policy" href={brand.privacyUrl}>
                Privacy Policy
              </a>
              <span aria-hidden="true">|</span>
              <a id="terms-and-conditions" href={brand.termsUrl}>
                Terms &amp; Conditions
              </a>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
