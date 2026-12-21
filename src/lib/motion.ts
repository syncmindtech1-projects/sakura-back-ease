import type { Variants } from "framer-motion";

/**
 * Shared motion language, taken from the job-search reference animation:
 * content pops in with a small rise + scale, items arrive one after another,
 * and lists re-play the same stagger whenever their data changes.
 * (Framer's <MotionConfig reducedMotion="user"> in App.tsx turns the movement off for users who ask.)
 */
export const ease = [0.22, 1, 0.36, 1] as const;

/** Parent that staggers its children. Pair with `popIn` / `fadeUp` on the children. */
export const stagger = (gap = 0.06, delay = 0): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren: gap, delayChildren: delay } },
});

/** Card / tile entrance: rises 14px, scales up from 97%. */
export const popIn: Variants = {
  hidden: { opacity: 0, y: 14, scale: 0.97 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.45, ease } },
};

/** Text and block entrance: a gentler rise without scaling. */
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease } },
};

/** Standard "scroll into view once" props for a stagger parent. */
export const inViewOnce = {
  initial: "hidden",
  whileInView: "show",
  viewport: { once: true, margin: "-60px" },
} as const;
