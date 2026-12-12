import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import Reveal from '../../components/common/Reveal';
import { aboutContent } from '../../data/company';
import {
  EASE_OUT_EXPO,
  MOTION_TIMING,
  createFadeUpVariant,
  createStaggerContainer,
  useSafeInView,
} from '../../utils/motion';

const pointsContainer = createStaggerContainer(0.05, 0.12);
const pointItem = createFadeUpVariant(8, 0.35);

export default function AboutPurpose({
  missionTitle = aboutContent.missionTitle,
  mission = aboutContent.mission,
  missionPoints = aboutContent.missionPoints,
  visionTitle = aboutContent.visionTitle,
  vision = aboutContent.vision,
  visionPoints = aboutContent.visionPoints,
}) {
  const purposeRef = useRef(null);
  const { isVisible, reduceMotion } = useSafeInView(purposeRef);

  return (
    <section ref={purposeRef} className="about-purpose section" aria-labelledby="purpose-heading">
      <div className="container">
        <Reveal className="about-purpose__intro" y={14}>
          <span className="about-purpose__eyebrow">WHAT DRIVES US</span>
          <h2 id="purpose-heading" className="heading-xl">Our Mission &amp; Our Vision</h2>
        </Reveal>

        <div className="about-purpose__grid">
          <motion.div
            className="about-purpose-card about-purpose-card--mission"
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: reduceMotion ? 0 : MOTION_TIMING.entrance, ease: EASE_OUT_EXPO }}
          >
            <h3 className="about-purpose-card__title">{missionTitle}</h3>
            <p className="about-purpose-card__text">{mission}</p>
            {missionPoints && (
              <motion.ul
                className="about-purpose-card__points"
                variants={pointsContainer}
                initial={reduceMotion ? 'visible' : 'hidden'}
                animate={isVisible ? 'visible' : 'hidden'}
              >
                {missionPoints.slice(0, 4).map((point) => (
                  <motion.li key={point} variants={pointItem}>
                    {point}
                  </motion.li>
                ))}
              </motion.ul>
            )}
          </motion.div>

          <motion.div
            className="about-purpose-card about-purpose-card--vision"
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: reduceMotion ? 0 : 0.1, duration: reduceMotion ? 0 : MOTION_TIMING.entrance, ease: EASE_OUT_EXPO }}
          >
            <h3 className="about-purpose-card__title">{visionTitle}</h3>
            <p className="about-purpose-card__text">{vision}</p>
            {visionPoints && (
              <motion.ul
                className="about-purpose-card__points"
                variants={pointsContainer}
                initial={reduceMotion ? 'visible' : 'hidden'}
                animate={isVisible ? 'visible' : 'hidden'}
              >
                {visionPoints.map((point) => (
                  <motion.li key={point} variants={pointItem}>
                    {point}
                  </motion.li>
                ))}
              </motion.ul>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
