import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import ServiceVisual from './ServiceVisual';
import {
  EASE_OUT_EXPO,
  MOTION_TIMING,
  createFadeUpVariant,
  createMediaRevealVariant,
  createStaggerContainer,
  useSafeInView,
} from '../../utils/motion';

const rmmListContainer = createStaggerContainer(0.045, 0.08);
const rmmListItem = createFadeUpVariant(10, 0.38);

export default function ServiceChapterCard({ service, index }) {
  const isReversed = index % 2 === 1;
  const chapterRef = useRef(null);
  const { isVisible, reduceMotion } = useSafeInView(chapterRef);
  const mediaVariant = createMediaRevealVariant({
    x: isReversed ? -16 : 16,
    y: 10,
    scale: 0.985,
  });

  return (
    <article
      ref={chapterRef}
      id={`service-${service.id}`}
      className={`service-chapter ${isReversed ? 'service-chapter--reversed' : ''} ${
        index % 2 === 0 ? 'section--white' : 'section--bg'
      }`}
    >
      <div className="container service-chapter__container">
        <div className="service-chapter__grid">
          {/* Text Column */}
          <div className="service-chapter__text-col">
            <motion.h2
              className="heading-xl service-chapter__title"
              initial={reduceMotion ? false : { opacity: 0, y: 16 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: reduceMotion ? 0 : MOTION_TIMING.entrance, ease: EASE_OUT_EXPO }}
            >
              {service.title}
            </motion.h2>

            <motion.div
              className="service-chapter__paragraphs"
              initial={reduceMotion ? false : { opacity: 0, y: 14 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{
                delay: reduceMotion ? 0 : 0.07,
                duration: reduceMotion ? 0 : MOTION_TIMING.entrance,
                ease: EASE_OUT_EXPO,
              }}
            >
              {service.paragraphs?.map((p, pIdx) => (
                <p key={pIdx} className="body-large service-chapter__text">
                  {p}
                </p>
              ))}
            </motion.div>

            {/* Remote Monitoring & Management Bullet Functions */}
            {service.functions && (
              <div className="rmm-functions-block">
                <motion.p
                  className="rmm-functions-intro"
                  initial={reduceMotion ? false : { opacity: 0, y: 10 }}
                  animate={isVisible ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: reduceMotion ? 0 : 0.12, duration: reduceMotion ? 0 : 0.4, ease: EASE_OUT_EXPO }}
                >
                  <strong>{service.functionsIntro}</strong>
                </motion.p>
                <motion.ul
                  className="rmm-functions-list"
                  variants={rmmListContainer}
                  initial={reduceMotion ? 'visible' : 'hidden'}
                  animate={isVisible ? 'visible' : 'hidden'}
                >
                  {service.functions.map((func, fIdx) => (
                    <motion.li key={fIdx} className="rmm-function-item" variants={rmmListItem}>
                      <span className="rmm-function-check">✓</span>
                      <span>{func}</span>
                    </motion.li>
                  ))}
                </motion.ul>
              </div>
            )}

            {service.concludingParagraph && (
              <motion.p
                className="body-large service-chapter__text"
                initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                animate={isVisible ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: reduceMotion ? 0 : 0.16, duration: reduceMotion ? 0 : 0.45, ease: EASE_OUT_EXPO }}
              >
                {service.concludingParagraph}
              </motion.p>
            )}

            <motion.div
              className="service-chapter__action"
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: reduceMotion ? 0 : 0.18, duration: reduceMotion ? 0 : 0.45, ease: EASE_OUT_EXPO }}
            >
              <Link to="/contact" className="btn btn--primary">
                <span>Consult on {service.title}</span>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
            </motion.div>
          </div>

          {/* Visual / Architecture Column */}
          <motion.div
            className="service-chapter__visual-col"
            variants={mediaVariant}
            initial={reduceMotion ? 'visible' : 'hidden'}
            animate={isVisible ? 'visible' : 'hidden'}
          >
            <ServiceVisual service={service} index={index} />
          </motion.div>
        </div>
      </div>
    </article>
  );
}
