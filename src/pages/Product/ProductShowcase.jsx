import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { productContent, intelligenceFlowStages } from '../../data/products';
import iesProductImage from '../../assets/images/IES product.webp';
import iesBenefitsImage from '../../assets/images/IES benifit.webp';
import {
  EASE_OUT_EXPO,
  createFadeUpVariant,
  createMediaRevealVariant,
  createStaggerContainer,
  useSafeInView,
} from '../../utils/motion';
import './ProductPortfolio.css';

const capContainer = createStaggerContainer(0.06, 0.04);
const capItem = createFadeUpVariant(14, 0.44);
const benefitContainer = createStaggerContainer(0.045, 0.08);
const benefitItem = createFadeUpVariant(10, 0.38);
const iesMediaVariant = createMediaRevealVariant({ x: 16, y: 10, scale: 0.985 });
const iesBenefitMediaVariant = createMediaRevealVariant({ x: -16, y: 10, scale: 0.985 });

const iesStageIcons = {
  monitoring: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 3" />
    </svg>
  ),
  analysis: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
    </svg>
  ),
  identification: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.3-4.3" />
      <path d="M11 8v3l2 1" />
    </svg>
  ),
  alerts: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
      <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
    </svg>
  ),
  safety: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  ),
};

export default function ProductShowcase() {
  const ref = useRef(null);
  const capRef = useRef(null);
  const benRef = useRef(null);
  const ctaRef = useRef(null);

  const { isVisible, reduceMotion } = useSafeInView(ref);
  const { isVisible: capVisible } = useSafeInView(capRef);
  const { isVisible: benVisible } = useSafeInView(benRef);
  const { isVisible: ctaVisible } = useSafeInView(ctaRef);

  return (
    <section
      id="ies"
      ref={ref}
      className="product-chapter product-chapter--ice"
      aria-labelledby="product-showcase-title"
    >
      <div className="container product-chapter__container">
        {/* ── 1. Product 01 Hero Showcase Split (Content Left, Image Right on Desktop; Image First on Mobile) ── */}
        <div className="product-chapter__hero product-chapter__hero--image-right">
          <motion.div
            className="product-chapter__copy"
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: reduceMotion ? 0 : 0.52, ease: EASE_OUT_EXPO }}
          >
            <span className="product-chapter__eyebrow">
              <span className="product-chapter__eyebrow-dot" aria-hidden="true" />
              <span>Electrical Safety &amp; Grounding</span>
            </span>

            <h2 id="product-showcase-title" className="product-chapter__title">
              Intelligent Earth-Pit Monitoring System (I-ES)
            </h2>

            <p className="product-chapter__tagline">{productContent.tagline}</p>

            <p className="product-chapter__category">
              Real-Time Electrical Grounding Monitoring System
            </p>

            <p className="product-chapter__meta" aria-label="I-ES key parameters">
              24x7 Monitoring  |  Resistance  |  Current  |  Voltage  |  Early Warnings
            </p>

            <p className="product-chapter__desc">{productContent.description}</p>

            <div className="product-chapter__overview">
              <h3 className="product-chapter__overview-title">Overview</h3>
              <p className="product-chapter__overview-text">
                I-ES brings intelligent, real-time monitoring to electrical grounding systems, continuously tracking resistance, current, and voltage parameters to identify potential faults before they become critical while improving the reliability, safety, and operating life of Earth Pits.
              </p>
            </div>
          </motion.div>

          <motion.div
            className="product-chapter__media-col"
            variants={iesMediaVariant}
            initial={reduceMotion ? 'visible' : 'hidden'}
            animate={isVisible ? 'visible' : 'hidden'}
          >
            <div className="product-chapter__media">
              <img
                src={iesProductImage}
                alt="I-ES earth-pit monitoring device with live resistance, current, and voltage readings"
                decoding="async"
                width="640"
                height="360"
              />
            </div>
          </motion.div>
        </div>

        {/* ── 2. Monitoring Capabilities ── */}
        <div ref={capRef} className="product-chapter__subsection">
          <motion.div
            className="product-chapter__subhead"
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={capVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: reduceMotion ? 0 : 0.44, ease: EASE_OUT_EXPO }}
          >
            <h3 className="product-chapter__subtitle">Monitoring Capabilities</h3>
          </motion.div>

          <motion.ul
            className="product-chapter__feature-list"
            aria-label="I-ES Monitoring Capabilities"
            variants={capContainer}
            initial={reduceMotion ? 'visible' : 'hidden'}
            animate={capVisible ? 'visible' : 'hidden'}
          >
            {intelligenceFlowStages.map((stage) => (
              <motion.li key={stage.id} className="product-chapter__feature-item" variants={capItem}>
                <div className="product-chapter__feature-icon" aria-hidden="true">
                  {iesStageIcons[stage.id]}
                </div>
                <div className="product-chapter__feature-body">
                  <div className="product-chapter__feature-head">
                    <h4 className="product-chapter__feature-title">{stage.title}</h4>
                  </div>
                  <p className="product-chapter__feature-desc">{stage.description}</p>
                </div>
              </motion.li>
            ))}
          </motion.ul>
        </div>

        {/* ── 3. Key Benefits Split ── */}
        <div ref={benRef} className="product-chapter__subsection">
          <div className="product-chapter__split-row">
            <motion.div
              className="product-chapter__media-col"
              variants={iesBenefitMediaVariant}
              initial={reduceMotion ? 'visible' : 'hidden'}
              animate={benVisible ? 'visible' : 'hidden'}
            >
              <div className="product-chapter__media">
                <img
                  src={iesBenefitsImage}
                  alt="I-ES mobile app screens for earth-pit monitoring, active pits, and alarms"
                  loading="lazy"
                  decoding="async"
                  width="640"
                  height="360"
                />
              </div>
            </motion.div>

            <div className="product-chapter__copy">
              <motion.div
                className="product-chapter__subhead"
                initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                animate={benVisible ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: reduceMotion ? 0 : 0.44, ease: EASE_OUT_EXPO }}
              >
                <h3 className="product-chapter__subtitle">Key Benefits</h3>
              </motion.div>

              <p className="product-chapter__check-intro">{productContent.benefitsIntro}</p>

              <motion.ul
                className="product-chapter__check-list"
                aria-label="I-ES product benefits"
                variants={benefitContainer}
                initial={reduceMotion ? 'visible' : 'hidden'}
                animate={benVisible ? 'visible' : 'hidden'}
              >
                {productContent.benefits.map((b, i) => (
                  <motion.li key={i} className="product-chapter__check-item" variants={benefitItem}>
                    <span className="product-chapter__check-badge" aria-hidden="true">
                      ✓
                    </span>
                    <span className="product-chapter__check-text">{b}</span>
                  </motion.li>
                ))}
              </motion.ul>
            </div>
          </div>
        </div>

        {/* ── 4. Product 01 Enquiry CTA Strip ── */}
        <motion.div
          ref={ctaRef}
          className="product-chapter__cta"
          initial={reduceMotion ? false : { opacity: 0, y: 14 }}
          animate={ctaVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: reduceMotion ? 0 : 0.48, ease: EASE_OUT_EXPO }}
        >
          <div className="product-chapter__cta-copy">
            <h3 className="product-chapter__cta-heading">
              Protect Your Grounding Infrastructure with I-ES
            </h3>
          </div>
          <div className="product-chapter__cta-actions">
            <Link to="/contact" className="btn btn--primary">
              <span>Enquire About I-ES</span>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path
                  d="M3 8h10M9 4l4 4-4 4"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Link>
            <Link to="/contact" className="btn btn--secondary">
              <span>Contact Us</span>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
