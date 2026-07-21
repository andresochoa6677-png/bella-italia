import type { ReactNode } from "react";
import { motion, type Variants } from "framer-motion";
import { Container } from "./Container";
import { fadeUp, staggerContainer, viewportOnce } from "@/lib/motion";
import { cn } from "@/lib/cn";

/**
 * Standard page section wrapper.
 *
 * Provides consistent vertical rhythm, an optional id anchor, an optional
 * surface background, and a Framer Motion stagger container so children using
 * `fadeUp` animate in on scroll.
 */
export interface SectionProps {
  id?: string;
  children: ReactNode;
  className?: string;
  /** Surface background token. */
  background?: "default" | "surface" | "dark" | "olive" | "wine";
  /** Disable the scroll-reveal stagger wrapper. */
  disableMotion?: boolean;
  /** Accessible label for landmark sections without a heading. */
  ariaLabel?: string;
}

const backgroundClasses: Record<NonNullable<SectionProps["background"]>, string> = {
  default: "bg-background",
  surface: "bg-surface",
  dark: "bg-foreground text-background",
  olive: "bg-olive text-cream grain",
  wine: "bg-wine text-cream grain",
};

export function Section({
  id,
  children,
  className,
  background = "default",
  disableMotion = false,
  ariaLabel,
}: SectionProps) {
  const content = (
    <Container as="div" className="py-24 sm:py-28 lg:py-36">
      {children}
    </Container>
  );

  return (
    <section
      id={id}
      aria-label={ariaLabel}
      className={cn(backgroundClasses[background], "scroll-mt-20", className)}
    >
      {disableMotion ? (
        content
      ) : (
        <motion.div
          variants={staggerContainer as Variants}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          {content}
        </motion.div>
      )}
    </section>
  );
}

/** Convenience export of the reveal variant for use inside sections. */
export const sectionItemVariant = fadeUp;
