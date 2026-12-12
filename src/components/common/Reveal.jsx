import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { EASE_OUT_EXPO, MOTION_TIMING, useSafeInView } from '../../utils/motion';

/**
 * Viewport scroll reveal with fail-safe visibility and reduced-motion support.
 */
export default function Reveal({
  children,
  delay = 0,
  duration = MOTION_TIMING.entrance,
  x = 0,
  y = 18,
  scale = 1,
  className = '',
  style,
}) {
  const ref = useRef(null);
  const { isVisible, reduceMotion } = useSafeInView(ref);

  if (reduceMotion) {
    return (
      <div className={className} style={style}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      ref={ref}
      className={className}
      style={style}
      initial={{ opacity: 0, x, y, scale }}
      animate={isVisible ? { opacity: 1, x: 0, y: 0, scale: 1 } : { opacity: 0, x, y, scale }}
      transition={{
        duration,
        ease: EASE_OUT_EXPO,
        delay: isVisible ? delay : 0,
      }}
    >
      {children}
    </motion.div>
  );
}
