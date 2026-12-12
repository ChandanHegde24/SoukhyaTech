import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { companyProfile } from '../../data/company';
import { EASE_OUT_EXPO, useSafeInView } from '../../utils/motion';
import './ConnectedIntelligence.css';

export default function ConnectedIntelligence() {
  const sectionRef = useRef(null);
  const { isVisible: inView, reduceMotion } = useSafeInView(sectionRef);

  return (
    <section
      ref={sectionRef}
      className="connected-intel"
      aria-labelledby="connected-intel-statement"
    >
      {/* Decorative Technical Background Elements */}
      <div className="connected-intel__bg-decorations" aria-hidden="true">
        <div className="connected-intel__grid-canvas" />
        <div className="connected-intel__glow-left" />
        <div className="connected-intel__glow-right" />
      </div>

      <div className="container connected-intel__container">
        {/* Statement Content Sitting Directly on Rich Background */}
        <div className="connected-intel__statement">
          <motion.p
            id="connected-intel-statement"
            className="connected-intel__text"
            initial={{ opacity: 0, y: 14 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{
              delay: reduceMotion ? 0 : 0.1,
              duration: reduceMotion ? 0 : 0.5,
              ease: EASE_OUT_EXPO,
            }}
          >
            {companyProfile.statement}
          </motion.p>
        </div>
      </div>
    </section>
  );
}
