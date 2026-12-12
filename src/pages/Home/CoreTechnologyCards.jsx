import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { homeOfferings } from '../../data/home';
import { EASE_OUT_EXPO, MOTION_TIMING, useSafeInView } from '../../utils/motion';
import './CoreTechnologyCards.css';

function HeadingIcon({ type }) {
  switch (type) {
    case 'activity':
      return (
        <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2" />
        </svg>
      );
    case 'brain-circuit':
      return (
        <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z" />
          <path d="M9 13a4.5 4.5 0 0 0 3-4" />
          <path d="M6.003 5.125A3 3 0 0 0 6.401 6.5" />
          <path d="M3.477 10.896a4 4 0 0 1 .585-.396" />
          <path d="M6 18a4 4 0 0 1-1.967-.516" />
          <path d="M12 13h4" />
          <path d="M12 18h6a2 2 0 0 1 2 2v1" />
          <path d="M12 8h8" />
          <path d="M16 8V5a2 2 0 0 1 2-2" />
          <circle cx="16" cy="13" r=".5" />
          <circle cx="18" cy="3" r=".5" />
          <circle cx="20" cy="21" r=".5" />
          <circle cx="20" cy="8" r=".5" />
        </svg>
      );
    case 'monitor-cog':
      return (
        <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 17v4" />
          <path d="M8 21h8" />
          <path d="M22 12v3a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7" />
          <circle cx="18" cy="6" r="3" />
          <path d="m15.2 4.9-.9-.4" />
          <path d="m15.2 7.1-.9.4" />
          <path d="m16.9 3.2-.4-.9" />
          <path d="m19.5 2.3-.4.9" />
          <path d="m19.5 9.7-.4-.9" />
          <path d="m16.9 8.8-.4.9" />
          <path d="m21.7 4.5-.9.4" />
          <path d="m21.7 7.5-.9-.4" />
        </svg>
      );
    case 'scan-eye':
      return (
        <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 7V5a2 2 0 0 1 2-2h2" />
          <path d="M17 3h2a2 2 0 0 1 2 2v2" />
          <path d="M21 17v2a2 2 0 0 1-2 2h-2" />
          <path d="M7 21H5a2 2 0 0 1-2-2v-2" />
          <circle cx="12" cy="12" r="1" />
          <path d="M18.944 12.33a1 1 0 0 0 0-.66 7.5 7.5 0 0 0-13.888 0 1 1 0 0 0 0 .66 7.5 7.5 0 0 0 13.888 0" />
        </svg>
      );
    default:
      return null;
  }
}

export default function CoreTechnologyCards() {
  const sectionRef = useRef(null);
  const { isVisible, reduceMotion } = useSafeInView(sectionRef);

  return (
    <section
      ref={sectionRef}
      className="core-tech-section"
      aria-labelledby="core-offerings-heading"
    >
      <div className="container core-tech-container">
        <h2 id="core-offerings-heading" className="sr-only">
          Core Offerings
        </h2>
        <div className="core-tech-grid">
          {homeOfferings.map((item, index) => (
            <motion.article
              key={item.id}
              className="core-tech-card"
              initial={reduceMotion ? false : { opacity: 0, y: 18 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{
                delay: reduceMotion ? 0 : MOTION_TIMING.stagger * index,
                duration: reduceMotion ? 0 : MOTION_TIMING.entrance,
                ease: EASE_OUT_EXPO,
              }}
            >
              <Link
                to={item.link}
                className="core-tech-card__visual-wrap"
                tabIndex={-1}
                aria-hidden="true"
              >
                <img
                  src={item.image}
                  srcSet={item.imageSrcSet}
                  sizes={item.imageSizes}
                  alt={item.imageAlt}
                  className="core-tech-card__image"
                  decoding="async"
                  fetchpriority="low"
                  width="640"
                  height="360"
                />
                <div className="core-tech-card__visual-overlay" />
              </Link>

              <div className="core-tech-card__body">
                <div className="core-tech-card__header-row">
                  <span
                    className={`core-tech-card__icon-box core-tech-card__icon-box--${item.iconType}`}
                    aria-hidden="true"
                  >
                    <HeadingIcon type={item.iconType} />
                  </span>
                  <h3 className="core-tech-card__title">
                    <Link to={item.link}>{item.title}</Link>
                  </h3>
                </div>

                <p className="core-tech-card__description">
                  {item.description}
                </p>

                <div className="core-tech-card__footer">
                  <Link
                    to={item.link}
                    className="core-tech-card__cta-btn"
                    aria-label={`Learn More about ${item.title}`}
                  >
                    <span>Learn More</span>
                    <svg
                      className="core-tech-card__cta-arrow"
                      width="15"
                      height="15"
                      viewBox="0 0 16 16"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M3.333 8h9.334M8.667 4l4 4-4 4"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </Link>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
