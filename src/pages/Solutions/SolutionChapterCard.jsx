import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import SolutionVisual from './SolutionVisual';
import {
  EASE_OUT_EXPO,
  MOTION_TIMING,
  createFadeUpVariant,
  createMediaRevealVariant,
  createStaggerContainer,
  useSafeInView,
} from '../../utils/motion';

const chipContainer = createStaggerContainer(0.04, 0.1);
const chipItem = createFadeUpVariant(8, 0.35);

export default function SolutionChapterCard({ solution, index }) {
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
      id={`solution-${solution.id}`}
      className={`solution-chapter ${isReversed ? 'solution-chapter--reversed' : ''} ${
        index % 2 === 0 ? 'section--white' : 'section--bg'
      }`}
    >
      <div className="container solution-chapter__container">
        <div className="solution-chapter__grid">
          {/* Text Column */}
          <div className="solution-chapter__text-col">
            <motion.h2
              className="heading-xl solution-chapter__title"
              initial={reduceMotion ? false : { opacity: 0, y: 16 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: reduceMotion ? 0 : MOTION_TIMING.entrance, ease: EASE_OUT_EXPO }}
            >
              {solution.title}
            </motion.h2>

            <motion.div
              className="solution-chapter__paragraphs"
              initial={reduceMotion ? false : { opacity: 0, y: 14 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{
                delay: reduceMotion ? 0 : 0.07,
                duration: reduceMotion ? 0 : MOTION_TIMING.entrance,
                ease: EASE_OUT_EXPO,
              }}
            >
              {solution.paragraphs?.map((p, pIdx) => (
                <p key={pIdx} className="body-large solution-chapter__text">
                  {p}
                </p>
              ))}
            </motion.div>

            {/* Technical Capability Tags */}
            <motion.div
              className="solution-chapter__tags"
              variants={chipContainer}
              initial={reduceMotion ? 'visible' : 'hidden'}
              animate={isVisible ? 'visible' : 'hidden'}
            >
              {solution.tags.map((tag) => (
                <motion.span key={tag} className="chip chip--solution" variants={chipItem}>
                  {tag}
                </motion.span>
              ))}
            </motion.div>

            <motion.div
              className="solution-chapter__action"
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: reduceMotion ? 0 : 0.18, duration: reduceMotion ? 0 : 0.45, ease: EASE_OUT_EXPO }}
            >
              <Link to="/contact" className="btn btn--primary">
                <span>Consult on {solution.shortTitle}</span>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
            </motion.div>
          </div>

          {/* Visual / Image Column */}
          <motion.div
            className="solution-chapter__visual-col"
            variants={mediaVariant}
            initial={reduceMotion ? 'visible' : 'hidden'}
            animate={isVisible ? 'visible' : 'hidden'}
          >
            <SolutionVisual solution={solution} index={index} />
          </motion.div>
        </div>
      </div>
    </article>
  );
}
