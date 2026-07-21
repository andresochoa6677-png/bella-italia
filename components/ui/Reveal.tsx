import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { fadeUp, viewportOnce } from "@/lib/motion";

/**
 * Reveal — animates a single child into view on scroll.
 *
 * Drop-in wrapper for any block that should fade+rise once. Pairs with the
 * `staggerContainer` on `Section` so children animate in sequence when nested.
 */
export interface RevealProps {
  children: ReactNode;
  className?: string;
  /** Override the animation variant. Defaults to `fadeUp`. */
  variant?: typeof fadeUp;
  /** Delay in seconds. */
  delay?: number;
}

export function Reveal({
  children,
  className,
  variant = fadeUp,
  delay = 0,
}: RevealProps) {
  return (
    <motion.div
      className={className}
      variants={variant}
      transition={{ delay }}
      // When used inside a Section's stagger container, `initial`/`whileInView`
      // are driven by the parent; this still works standalone.
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
    >
      {children}
    </motion.div>
  );
}
