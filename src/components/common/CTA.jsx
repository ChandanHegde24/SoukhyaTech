import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { contactInfo } from '../../data/contact';
import { EASE_OUT_EXPO, useSafeInView } from '../../utils/motion';
import './CTA.css';

export default function CTA({
  eyebrow = 'Get Started',
  heading = 'Ready to connect your operations?',
  subheading,
  description = 'Talk to a Soukhya Tech expert and discover how connected intelligence can transform your infrastructure.',
  primaryAction,
  secondaryAction,
  primaryLabel = 'Talk to an Expert',
  primaryTo = '/contact',
  secondaryLabel = 'Explore Solutions',
  secondaryTo = '/solutions',
}) {
  const ref = useRef(null);
  const { isVisible, reduceMotion } = useSafeInView(ref);

  const pLabel = primaryAction?.label || primaryLabel;
  const pTo    = primaryAction?.to || primaryTo;
  const sLabel = secondaryAction?.label || secondaryLabel;
  const sTo    = secondaryAction?.to || secondaryTo;
  const desc   = subheading || description;

  return (
    <section className="cta-section section--cta" ref={ref} aria-labelledby="cta-title">
      {/* Decorative Network Ambient Lines */}
      <div className="cta-section__network-bg" aria-hidden="true" />

      <div className="container cta-section__inner">
        <div className="cta-section__header-group">
          <motion.div
            className="cta-section__eyebrow"
            initial={reduceMotion ? false : { opacity: 0, y: -6 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: reduceMotion ? 0 : 0.35, ease: EASE_OUT_EXPO }}
          >
            <span>{eyebrow}</span>
          </motion.div>

          <motion.h2
            id="cta-title"
            className="cta-section__heading"
            initial={reduceMotion ? false : { opacity: 0, y: 14 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: reduceMotion ? 0 : 0.07, duration: reduceMotion ? 0 : 0.55, ease: EASE_OUT_EXPO }}
          >
            {heading}
          </motion.h2>

          <motion.p
            className="cta-section__desc"
            initial={reduceMotion ? false : { opacity: 0, y: 10 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: reduceMotion ? 0 : 0.14, duration: reduceMotion ? 0 : 0.45, ease: EASE_OUT_EXPO }}
          >
            {desc}
          </motion.p>
        </div>

        <motion.div
          className="cta-section__actions-group"
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: reduceMotion ? 0 : 0.2, duration: reduceMotion ? 0 : 0.48, ease: EASE_OUT_EXPO }}
        >
          <div className="cta-section__btn-row">
            <Link to={pTo} className="btn cta-btn-primary">
              <span>{pLabel}</span>
              <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </Link>
            {sLabel && (
              <Link to={sTo} className="btn cta-btn-secondary">
                <span>{sLabel}</span>
              </Link>
            )}
          </div>

          <div className="cta-section__contact-block">
            <a
              href={`tel:${contactInfo.phone.replace(/\s/g, '')}`}
              className="cta-section__contact-item"
              aria-label={`Call Soukhya Tech at ${contactInfo.phone}`}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.58a1 1 0 0 1-.25 1.01l-2.2 2.2Z"/>
              </svg>
              <span>{contactInfo.phone}</span>
            </a>
            <a
              href={`mailto:${contactInfo.email}`}
              className="cta-section__contact-item"
              aria-label={`Email Soukhya Tech at ${contactInfo.email}`}
            >
              <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <rect x="1" y="3" width="14" height="10" rx="2" stroke="currentColor" strokeWidth="1.3"/>
                <path d="m1 5 7 4.5L15 5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
              </svg>
              <span>{contactInfo.email}</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
