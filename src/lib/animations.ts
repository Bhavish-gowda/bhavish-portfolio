import type { Variants } from "framer-motion";

// ─── Spring Configs ───────────────────────────────────────────────────────────

export const SPRING_GENTLE = { type: "spring", stiffness: 300, damping: 30 } as const;
export const SPRING_BOUNCY = { type: "spring", stiffness: 400, damping: 25 } as const;
export const SPRING_STIFF  = { type: "spring", stiffness: 500, damping: 40 } as const;

// ─── Core Variants ────────────────────────────────────────────────────────────

export const fadeUp: Variants = {
  hidden:  { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
};

export const fadeDown: Variants = {
  hidden:  { opacity: 0, y: -20 },
  visible: { opacity: 1, y: 0,  transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
};

export const fadeIn: Variants = {
  hidden:  { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.5, ease: "easeOut" } },
};

export const fadeLeft: Variants = {
  hidden:  { opacity: 0, x: -28 },
  visible: { opacity: 1, x: 0,  transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
};

export const fadeRight: Variants = {
  hidden:  { opacity: 0, x: 28 },
  visible: { opacity: 1, x: 0,  transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
};

export const scaleIn: Variants = {
  hidden:  { opacity: 0, scale: 0.92 },
  visible: { opacity: 1, scale: 1,   transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } },
};

export const scaleUp: Variants = {
  hidden:  { opacity: 0, scale: 0.85 },
  visible: { opacity: 1, scale: 1,   transition: SPRING_GENTLE },
};

// ─── Container / Stagger ─────────────────────────────────────────────────────

export const staggerContainer: Variants = {
  hidden:  {},
  visible: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
};

export const staggerContainerFast: Variants = {
  hidden:  {},
  visible: { transition: { staggerChildren: 0.05, delayChildren: 0 } },
};

export const staggerContainerSlow: Variants = {
  hidden:  {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
};

// ─── Hero Specific ────────────────────────────────────────────────────────────

export const heroEntrance: Variants = {
  hidden:  { opacity: 0, y: 30, filter: "blur(8px)" },
  visible: { opacity: 1, y: 0,  filter: "blur(0px)", transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

export const heroEntranceStagger: Variants = {
  hidden:  {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } },
};

// ─── Timeline ─────────────────────────────────────────────────────────────────

export const timelineLineVariant: Variants = {
  hidden:  { scaleY: 0, originY: 0 },
  visible: { scaleY: 1, transition: { duration: 1.2, ease: [0.22, 1, 0.36, 1] } },
};

export const timelineNodeVariant: Variants = {
  hidden:  { scale: 0, opacity: 0 },
  visible: { scale: 1, opacity: 1, transition: SPRING_BOUNCY },
};

// ─── Card Hover ───────────────────────────────────────────────────────────────

export const cardHoverVariant = {
  rest:  { y: 0,  scale: 1,    transition: { duration: 0.3, ease: "easeOut" } },
  hover: { y: -6, scale: 1.01, transition: { duration: 0.3, ease: "easeOut" } },
};

export const cardReveal: Variants = {
  hidden:  { opacity: 0, y: 22, scale: 0.97 },
  visible: { opacity: 1, y: 0,  scale: 1,   transition: { duration: 0.48, ease: [0.22, 1, 0.36, 1] } },
};

export const springPop: Variants = {
  hidden:  { opacity: 0, scale: 0.82 },
  visible: { opacity: 1, scale: 1,   transition: { type: "spring", stiffness: 360, damping: 22 } },
};
