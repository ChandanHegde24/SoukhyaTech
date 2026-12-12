import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { soukhyaVisionContent } from '../../data/products';
import soukhyaVisionHero from '../../assets/images/soukhya-vision.webp';
import soukhyaVisionHero720 from '../../assets/images/soukhya-vision-720.webp';
import {
  EASE_OUT_EXPO,
  createFadeUpVariant,
  createMediaRevealVariant,
  createStaggerContainer,
  useSafeInView,
} from '../../utils/motion';
import './ProductPortfolio.css';

const capContainer = createStaggerContainer(0.055, 0.04);
const capItem = createFadeUpVariant(14, 0.44);
const envContainer = createStaggerContainer(0.06, 0.04);
const envItem = createFadeUpVariant(12, 0.42);
const benefitContainer = createStaggerContainer(0.05, 0.04);
const benefitItem = createFadeUpVariant(10, 0.38);
const svMediaVariant = createMediaRevealVariant({ x: -16, y: 10, scale: 0.985 });

const capabilityIcons = {
  camera: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3Z" />
      <circle cx="12" cy="13" r="3.5" />
    </svg>
  ),
  alert: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
      <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
    </svg>
  ),
  crowd: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  ),
  vehicle: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2" />
      <circle cx="7" cy="17" r="2" />
      <path d="M9 17h6" />
      <circle cx="17" cy="17" r="2" />
    </svg>
  ),
  insights: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 3v18h18" />
      <path d="m19 9-5 5-4-4-3 3" />
    </svg>
  ),
  safety: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 18a1 1 0 0 0 1 1h18a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1H3a1 1 0 0 0-1 1v2z" />
      <path d="M10 15V6a2 2 0 1 1 4 0v9" />
      <path d="M4 15v-3a8 8 0 0 1 6-7.7" />
      <path d="M20 15v-3a8 8 0 0 0-6-7.7" />
    </svg>
  ),
  management: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z" />
    </svg>
  ),
};

const environmentIcons = {
  // Lucide: building-2
  city: (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z" />
      <path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2" />
      <path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2" />
      <path d="M10 6h4" />
      <path d="M10 10h4" />
      <path d="M10 14h4" />
      <path d="M10 18h4" />
    </svg>
  ),
  // Lucide: graduation-cap
  campus: (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z" />
      <path d="M22 10v6" />
      <path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5" />
    </svg>
  ),
  // Lucide: factory
  factory: (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 20a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8l-7 5V8l-7 5V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" />
      <path d="M17 18h1" />
      <path d="M12 18h1" />
      <path d="M7 18h1" />
    </svg>
  ),
  // Lucide: landmark
  university: (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round">
      <line x1="3" x2="21" y1="22" y2="22" />
      <line x1="6" x2="6" y1="18" y2="11" />
      <line x1="10" x2="10" y1="18" y2="11" />
      <line x1="14" x2="14" y1="18" y2="11" />
      <line x1="18" x2="18" y1="18" y2="11" />
      <polygon points="12 2 20 7 4 7" />
    </svg>
  ),
  // Lucide: shopping-bag
  mall: (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
      <path d="M3 6h18" />
      <path d="M16 10a4 4 0 0 1-8 0" />
    </svg>
  ),
};

const architectureIcons = {
  camera: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 10a4 4 0 0 0-8 0v2h8v-2Z" />
      <path d="M2 12h20" />
      <path d="M6 12v3a6 6 0 0 0 12 0v-3" />
      <circle cx="12" cy="15" r="2" />
    </svg>
  ),
  edge: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <rect x="4" y="4" width="16" height="16" rx="2" />
      <rect x="9" y="9" width="6" height="6" />
      <path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3" />
    </svg>
  ),
  platform: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="3" width="20" height="6" rx="1.5" />
      <rect x="2" y="13" width="20" height="6" rx="1.5" />
      <path d="M6 6h.01M6 16h.01M10 6h8M10 16h8" />
    </svg>
  ),
  dashboard: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="3" width="20" height="14" rx="2" />
      <path d="M8 21h8M12 17v4" />
      <path d="m7 12 3-3 3 2 4-4" />
    </svg>
  ),
};

const benefitIcons = {
  shield: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  ),
  efficiency: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="3" />
      <path d="M12 1v4M12 19v4M4.22 4.22l2.83 2.83M16.95 16.95l2.83 2.83M1 12h4M19 12h4M4.22 19.78l2.83-2.83M16.95 7.05l2.83-2.83" />
    </svg>
  ),
  chart: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 3v18h18" />
      <path d="M7 16v-4M12 16V8M17 16V5" />
    </svg>
  ),
  cost: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 3h12M6 8h12M6 13l8.5 8M6 13h3a4 4 0 0 0 0-8" />
    </svg>
  ),
  scale: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
    </svg>
  ),
  sustainability: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
      <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
    </svg>
  ),
};

export default function SoukhyaVisionSection() {
  const sectionRef = useRef(null);
  const capRef = useRef(null);
  const envRef = useRef(null);
  const archRef = useRef(null);
  const benRef = useRef(null);
  const ctaRef = useRef(null);

  const { isVisible, reduceMotion } = useSafeInView(sectionRef);
  const { isVisible: capVisible } = useSafeInView(capRef);
  const { isVisible: envVisible } = useSafeInView(envRef);
  const { isVisible: archVisible } = useSafeInView(archRef);
  const { isVisible: benVisible } = useSafeInView(benRef);
  const { isVisible: ctaVisible } = useSafeInView(ctaRef);

  const {
    name,
    tagline,
    category,
    attributes,
    heroDescription,
    overviewTitle,
    overviewDescription,
    capabilities,
    environments,
    architecture,
    benefits,
    cta,
  } = soukhyaVisionContent;

  return (
    <section
      id="soukhya-vision"
      ref={sectionRef}
      className="product-chapter product-chapter--white"
      aria-labelledby="soukhya-vision-title"
    >
      <div className="container product-chapter__container">
        {/* ── 1. Product 02 Hero Showcase Split (Image Left, Content Right on Desktop; Image First on Mobile) ── */}
        <div className="product-chapter__hero product-chapter__hero--image-left">
          <motion.div
            className="product-chapter__media-col"
            variants={svMediaVariant}
            initial={reduceMotion ? 'visible' : 'hidden'}
            animate={isVisible ? 'visible' : 'hidden'}
          >
            <div className="product-chapter__media">
              <img
                src={soukhyaVisionHero}
                srcSet={`${soukhyaVisionHero720} 720w, ${soukhyaVisionHero} 1344w`}
                sizes="(max-width: 900px) 100vw, 680px"
                alt="Soukhya Vision AI video intelligence platform showing smart city CCTV detection and real-time analytics"
                loading="lazy"
                decoding="async"
                width="640"
                height="360"
              />
            </div>
          </motion.div>

          <motion.div
            className="product-chapter__copy"
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: reduceMotion ? 0 : 0.08, duration: reduceMotion ? 0 : 0.52, ease: EASE_OUT_EXPO }}
          >
            <span className="product-chapter__eyebrow">
              <span className="product-chapter__eyebrow-dot" aria-hidden="true" />
              <span>AI Video Intelligence</span>
            </span>

            <h2 id="soukhya-vision-title" className="product-chapter__title">
              {name}
            </h2>

            <p className="product-chapter__tagline">{tagline}</p>

            <p className="product-chapter__category">{category}</p>

            <p className="product-chapter__meta" aria-label="Soukhya Vision highlights">
              {attributes.join('  |  ')}
            </p>

            <p className="product-chapter__desc">{heroDescription}</p>

            <div className="product-chapter__overview">
              <h3 className="product-chapter__overview-title">{overviewTitle}</h3>
              <p className="product-chapter__overview-text">{overviewDescription}</p>
            </div>
          </motion.div>
        </div>

        {/* ── 2. Video Intelligence Capabilities ── */}
        <div ref={capRef} className="product-chapter__subsection">
          <motion.div
            className="product-chapter__subhead"
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={capVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: reduceMotion ? 0 : 0.44, ease: EASE_OUT_EXPO }}
          >
            <h3 className="product-chapter__subtitle">Video Intelligence Capabilities</h3>
          </motion.div>

          <motion.ul
            className="product-chapter__feature-list"
            aria-label="Soukhya Vision Video Intelligence Capabilities"
            variants={capContainer}
            initial={reduceMotion ? 'visible' : 'hidden'}
            animate={capVisible ? 'visible' : 'hidden'}
          >
            {capabilities.map((cap) => (
              <motion.li key={cap.id} className="product-chapter__feature-item" variants={capItem}>
                <div className="product-chapter__feature-icon" aria-hidden="true">
                  {capabilityIcons[cap.icon]}
                </div>
                <div className="product-chapter__feature-body">
                  <div className="product-chapter__feature-head">
                    <h4 className="product-chapter__feature-title">{cap.title}</h4>
                  </div>
                  <p className="product-chapter__feature-desc">{cap.description}</p>
                </div>
              </motion.li>
            ))}
          </motion.ul>
        </div>

        {/* ── 3. Deployment Environments ── */}
        <div ref={envRef} className="product-chapter__subsection">
          <motion.div
            className="product-chapter__subhead"
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={envVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: reduceMotion ? 0 : 0.44, ease: EASE_OUT_EXPO }}
          >
            <h3 className="product-chapter__subtitle">Deployment Environments</h3>
          </motion.div>

          <motion.ul
            className="product-chapter__environments"
            aria-label="Soukhya Vision Deployment Environments"
            variants={envContainer}
            initial={reduceMotion ? 'visible' : 'hidden'}
            animate={envVisible ? 'visible' : 'hidden'}
          >
            {environments.map((env) => (
              <motion.li key={env.id} className="product-chapter__env-item" variants={envItem}>
                <div className="product-chapter__env-icon" aria-hidden="true">
                  {environmentIcons[env.icon]}
                </div>
                <h4 className="product-chapter__env-title">{env.title}</h4>
                <p className="product-chapter__env-desc">{env.description}</p>
              </motion.li>
            ))}
          </motion.ul>
        </div>

        {/* ── 4. Solution Architecture (High-Level) ── */}
        <div ref={archRef} className="product-chapter__subsection">
          <motion.div
            className="product-chapter__subhead"
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={archVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: reduceMotion ? 0 : 0.44, ease: EASE_OUT_EXPO }}
          >
            <h3 className="product-chapter__subtitle">Solution Architecture (High-Level)</h3>
          </motion.div>

          <div
            className="product-chapter__diagram"
            role="img"
            aria-label="Solution Architecture: Cameras (IP / CCTV) to Edge AI (Real-time Analytics) to Central Platform (VMS + AI Analytics) to Intelligent Dashboard (Alerts, Insights, Reports)"
          >
            {architecture.map((node, idx) => (
              <React.Fragment key={node.id}>
                <motion.div
                  className="product-chapter__diagram-stage"
                  initial={reduceMotion ? false : { opacity: 0, y: 14 }}
                  animate={archVisible ? { opacity: 1, y: 0 } : {}}
                  transition={{
                    delay: reduceMotion ? 0 : idx * 0.085,
                    duration: reduceMotion ? 0 : 0.44,
                    ease: EASE_OUT_EXPO,
                  }}
                >
                  <div className="product-chapter__diagram-icon" aria-hidden="true">
                    {architectureIcons[node.icon]}
                  </div>
                  <h4 className="product-chapter__diagram-title">{node.title}</h4>
                  <span className="product-chapter__diagram-sub">{node.subtitle}</span>
                </motion.div>

                {idx < architecture.length - 1 && (
                  <motion.div
                    className="product-chapter__diagram-arrow"
                    style={{ '--arrow-delay': `${idx * 0.35}s` }}
                    aria-hidden="true"
                    initial={reduceMotion ? false : { opacity: 0, scale: 0.85 }}
                    animate={archVisible ? { opacity: 1, scale: 1 } : {}}
                    transition={{
                      delay: reduceMotion ? 0 : 0.05 + idx * 0.085,
                      duration: reduceMotion ? 0 : 0.35,
                      ease: EASE_OUT_EXPO,
                    }}
                  >
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                      <path
                        d="M5 12h14M13 6l6 6-6 6"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </motion.div>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* ── 5. Key Benefits ── */}
        <div ref={benRef} className="product-chapter__subsection">
          <motion.div
            className="product-chapter__subhead"
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={benVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: reduceMotion ? 0 : 0.44, ease: EASE_OUT_EXPO }}
          >
            <h3 className="product-chapter__subtitle">Key Benefits</h3>
          </motion.div>

          <motion.ul
            className="product-chapter__benefits-row"
            aria-label="Soukhya Vision Key Benefits"
            variants={benefitContainer}
            initial={reduceMotion ? 'visible' : 'hidden'}
            animate={benVisible ? 'visible' : 'hidden'}
          >
            {benefits.map((benefit) => (
              <motion.li key={benefit.id} className="product-chapter__benefit-point" variants={benefitItem}>
                <span className="product-chapter__benefit-icon" aria-hidden="true">
                  {benefitIcons[benefit.icon]}
                </span>
                <span className="product-chapter__benefit-label">{benefit.title}</span>
              </motion.li>
            ))}
          </motion.ul>
        </div>

        {/* ── 6. Product 02 Enquiry CTA Strip ── */}
        <motion.div
          ref={ctaRef}
          className="product-chapter__cta"
          initial={reduceMotion ? false : { opacity: 0, y: 14 }}
          animate={ctaVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: reduceMotion ? 0 : 0.48, ease: EASE_OUT_EXPO }}
        >
          <div className="product-chapter__cta-copy">
            <h3 className="product-chapter__cta-heading">{cta.heading}</h3>
          </div>
          <div className="product-chapter__cta-actions">
            <Link to={cta.buttonTo} className="btn btn--primary">
              <span>{cta.buttonLabel}</span>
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
