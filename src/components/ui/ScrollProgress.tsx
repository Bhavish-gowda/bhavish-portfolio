"use client";

import { motion, useScroll, useSpring } from "framer-motion";

/**
 * Thin gradient scroll progress bar fixed at the top of the viewport.
 * Uses Framer Motion's useScroll + useSpring for a smooth, premium feel.
 */
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 300,
    damping: 35,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-[2px] origin-left z-[9998] pointer-events-none"
      style={{
        scaleX,
        background:
          "linear-gradient(90deg, #7c3aed 0%, #6366f1 40%, #38bdf8 80%, #c084fc 100%)",
        boxShadow: "0 0 8px rgba(139, 92, 246, 0.6)",
      }}
    />
  );
}
