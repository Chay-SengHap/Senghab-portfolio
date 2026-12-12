import { useReducedMotion } from 'framer-motion';

export function useScrollReveal() {
  const reduced = useReducedMotion();

  return (delay = 0) => {
    if (reduced) return { initial: false };
    return {
      initial: { opacity: 0, y: 56 },
      whileInView: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] },
      },
      viewport: { once: true, amount: 'some', margin: '0px 0px -12px 0px' },
    };
  };
}

export const spring = {
  type: 'spring',
  stiffness: 240,
  damping: 24,
  mass: 0.8,
};

export const softSpring = {
  type: 'spring',
  stiffness: 150,
  damping: 22,
  mass: 0.9,
};

export const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.55, ease: 'easeOut' } },
};

export const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0, transition: { ...softSpring } },
};

export const scaleIn = {
  hidden: { opacity: 0, scale: 0.96, y: 14 },
  visible: { opacity: 1, scale: 1, y: 0, transition: { ...softSpring } },
};

export const stampVariant = {
  hidden: { opacity: 0, scale: 1.15, rotate: -2.5, y: -6 },
  visible: {
    opacity: 1,
    scale: 1,
    rotate: 0,
    y: 0,
    transition: { type: 'spring', stiffness: 320, damping: 20 },
  },
};

export const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.11,
      delayChildren: 0.08,
    },
  },
};

export const viewportReveal = {
  once: true,
  amount: 0.16,
  margin: '0px 0px -45px 0px',
};

// Use this helper when a component needs a motion value that respects system preferences.
export function useMotionPreference() {
  const shouldReduceMotion = useReducedMotion();
  return {
    shouldReduceMotion: Boolean(shouldReduceMotion),
    entranceY: shouldReduceMotion ? 0 : 22,
    duration: shouldReduceMotion ? 0.01 : 0.55,
  };
}
