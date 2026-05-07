import type { Variants, Transition } from 'framer-motion'

// ===========================
// TRANSITION PRESETS
// ===========================
export const smoothSpring: Transition = {
  type: 'spring',
  stiffness: 100,
  damping: 20,
  mass: 0.8,
}

export const snappySpring: Transition = {
  type: 'spring',
  stiffness: 300,
  damping: 30,
}

export const easeOut: Transition = {
  duration: 0.6,
  ease: [0.16, 1, 0.3, 1],
}

export const easeInOut: Transition = {
  duration: 0.5,
  ease: [0.4, 0, 0.2, 1],
}

// ===========================
// ANIMATION VARIANTS
// ===========================
export const fadeInUp: Variants = {
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0, transition: easeOut },
}

export const fadeInDown: Variants = {
  initial: { opacity: 0, y: -30 },
  animate: { opacity: 1, y: 0, transition: easeOut },
}

export const fadeInLeft: Variants = {
  initial: { opacity: 0, x: -40 },
  animate: { opacity: 1, x: 0, transition: easeOut },
}

export const fadeInRight: Variants = {
  initial: { opacity: 0, x: 40 },
  animate: { opacity: 1, x: 0, transition: easeOut },
}

export const fadeIn: Variants = {
  initial: { opacity: 0 },
  animate: { opacity: 1, transition: { duration: 0.8 } },
}

export const scaleIn: Variants = {
  initial: { opacity: 0, scale: 0.9 },
  animate: { opacity: 1, scale: 1, transition: smoothSpring },
}

export const slideUp: Variants = {
  initial: { opacity: 0, y: 60 },
  animate: { opacity: 1, y: 0, transition: smoothSpring },
}

// ===========================
// CONTAINER VARIANTS
// ===========================
export const staggerContainer: Variants = {
  initial: {},
  animate: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1,
    },
  },
}

export const staggerContainerFast: Variants = {
  initial: {},
  animate: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.05,
    },
  },
}

// ===========================
// HOVER / TAP ANIMATIONS
// ===========================
export const hoverScale = {
  whileHover: { scale: 1.03, transition: snappySpring },
  whileTap: { scale: 0.97 },
}

export const hoverLift = {
  whileHover: { y: -4, transition: snappySpring },
}

export const hoverGlow = {
  whileHover: {
    boxShadow: '0 0 30px rgba(74, 222, 128, 0.2)',
    transition: { duration: 0.3 },
  },
}

// ===========================
// NAVBAR ANIMATION
// ===========================
export const navbarVariants = {
  transparent: {
    backgroundColor: 'rgba(0, 0, 0, 0)',
    backdropFilter: 'blur(0px)',
    boxShadow: '0 0 0 rgba(0,0,0,0)',
  },
  solid: {
    backgroundColor: 'rgba(10, 46, 26, 0.95)',
    backdropFilter: 'blur(20px)',
    boxShadow: '0 4px 30px rgba(0, 0, 0, 0.15)',
  },
}

// ===========================
// PAGE TRANSITION
// ===========================
export const pageTransition: Variants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.4, 0, 0.2, 1] } },
  exit: { opacity: 0, y: -10, transition: { duration: 0.2 } },
}
