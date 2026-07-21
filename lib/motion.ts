import type { Variants, Transition } from "framer-motion";

/**
 * Shared Framer Motion animation primitives.
 *
 * Defining variants here keeps section components declarative and ensures
 * consistent motion timing across the site. All variants respect the
 * `prefers-reduced-motion` media query via the global CSS override.
 *
 * The redesign favors slow, cinematic reveals — long durations, soft easing,
 * and gentle distances — to feel editorial rather than buzzy.
 */

export const easeOut: Transition["ease"] = [0.22, 1, 0.36, 1];
/** A slightly softer, more luxurious ease for image reveals. */
export const easeSoft: Transition["ease"] = [0.16, 1, 0.3, 1];

/** Fade + rise into view. The workhorse reveal animation. */
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: easeOut },
  },
};

/** Slow, cinematic fade + rise — for hero and headline moments. */
export const fadeUpCinema: Variants = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 1, ease: easeSoft },
  },
};

/** Fade in place — for backgrounds and subtle elements. */
export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.8, ease: easeOut } },
};

/** Slow fade for atmospheric layers. */
export const fadeInSlow: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 1.4, ease: easeSoft } },
};

/** Scale up slightly while fading in — used for image cards. */
export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.96 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5, ease: easeOut },
  },
};

/**
 * Image reveal — fades in while gently scaling down from 1.08 to 1.
 * Pairs with a clip/scale on the frame for a soft "developing" feel.
 */
export const imageReveal: Variants = {
  hidden: { opacity: 0, scale: 1.08 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 1.2, ease: easeSoft },
  },
};

/** Frame reveal — the clipping container scales/fades with the image. */
export const frameReveal: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: easeSoft },
  },
};

/** Stagger container — children animate in sequence. */
export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.09, delayChildren: 0.05 },
  },
};

/** Faster stagger for denser grids. */
export const staggerContainerFast: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.06 },
  },
};

/** A more generous, slower stagger for editorial sequences. */
export const staggerEditorial: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12, delayChildren: 0.08 },
  },
};

/**
 * Common viewport config for `whileInView` triggers. Animates once, with a
 * small margin so elements begin animating just before fully in view.
 */
export const viewportOnce = { once: true, margin: "-80px 0px -80px 0px" as const };
