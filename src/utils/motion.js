import { useEffect, useState } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';

export const EASE_OUT_EXPO = [0.16, 1, 0.3, 1];

export const MOTION_TIMING = {
  fast: 0.18,
  normal: 0.3,
  entrance: 0.5,
  slow: 0.62,
  stagger: 0.065,
};

export const VIEWPORT_ONCE = {
  once: true,
  amount: 0.05,
};

/**
 * Shared Framer Motion stagger container variant.
 */
export const createStaggerContainer = (staggerChildren = MOTION_TIMING.stagger, delayChildren = 0) => ({
  hidden: {},
  visible: {
    transition: {
      staggerChildren,
      delayChildren,
    },
  },
});

/**
 * Standard fade-up item variant for staggered headings, copy, and list rows.
 */
export const createFadeUpVariant = (distance = 16, duration = MOTION_TIMING.entrance) => ({
  hidden: { opacity: 0, y: distance },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration,
      ease: EASE_OUT_EXPO,
    },
  },
});

/**
 * Controlled GPU reveal for product/solution images and architectural visuals.
 */
export const createMediaRevealVariant = ({ x = 0, y = 14, scale = 0.985 } = {}) => ({
  hidden: { opacity: 0, x, y, scale },
  visible: {
    opacity: 1,
    x: 0,
    y: 0,
    scale: 1,
    transition: {
      duration: MOTION_TIMING.slow,
      ease: EASE_OUT_EXPO,
    },
  },
});

/**
 * Scroll-visibility hook combining Framer Motion useInView, reduced-motion,
 * and a timeout fail-safe so animated sections never stay invisible.
 */
export function useSafeInView(ref, options = VIEWPORT_ONCE) {
  const inView = useInView(ref, options);
  const reduceMotion = useReducedMotion();
  const [fallbackVisible, setFallbackVisible] = useState(false);

  useEffect(() => {
    if (inView || reduceMotion) return undefined;
    const timer = setTimeout(() => {
      setFallbackVisible(true);
    }, 900);
    return () => clearTimeout(timer);
  }, [inView, reduceMotion]);

  return {
    isVisible: Boolean(reduceMotion || inView || fallbackVisible),
    reduceMotion: Boolean(reduceMotion),
  };
}
