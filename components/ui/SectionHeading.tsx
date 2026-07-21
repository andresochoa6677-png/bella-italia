import { motion } from "framer-motion";
import { cn } from "@/lib/cn";
import { fadeUp } from "@/lib/motion";

/**
 * Reusable section heading: eyebrow, title, optional subtitle.
 *
 * Editorial treatment: an eyebrow rendered as a small caps label preceded by a
 * short terracotta rule, a large balanced Fraunces title, and a relaxed
 * supporting subtitle. Animates in via the shared `fadeUp` variant.
 */
export interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  /** Optional italic accent appended to the title (e.g. "the table"). */
  titleAccent?: string;
  subtitle?: string;
  /** Align the heading block. */
  align?: "left" | "center";
  /** Render on a dark surface — adjusts muted text color. */
  onDark?: boolean;
  /** Render a decorative ornament beneath the title. */
  ornament?: boolean;
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  titleAccent,
  subtitle,
  align = "left",
  onDark = false,
  ornament = false,
  className,
}: SectionHeadingProps) {
  const isCenter = align === "center";
  return (
    <motion.div
      variants={fadeUp}
      className={cn(
        "flex flex-col gap-5",
        isCenter && "items-center text-center",
        className,
      )}
    >
      {eyebrow && (
        <span
          className={cn(
            "inline-flex items-center gap-3 text-[0.7rem] font-semibold uppercase tracking-[0.32em]",
            onDark ? "text-terracotta" : "text-terracotta",
          )}
        >
          <span
            aria-hidden="true"
            className={cn("h-px w-8 bg-current", isCenter && "opacity-70")}
          />
          {eyebrow}
        </span>
      )}
      <h2
        className={cn(
          "font-display text-4xl leading-[1.05] sm:text-5xl lg:text-[3.4rem]",
          "max-w-2xl text-balance",
          isCenter && "mx-auto max-w-3xl",
        )}
      >
        {title}
        {titleAccent && (
          <span className="font-display italic text-terracotta"> {titleAccent}</span>
        )}
      </h2>
      {ornament && (
        <span className="ornament mt-1" aria-hidden="true">
          <span className="ornament__glyph" />
        </span>
      )}
      {subtitle && (
        <p
          className={cn(
            "max-w-2xl text-base leading-relaxed sm:text-lg text-pretty",
            onDark ? "text-cream/70" : "text-muted",
            isCenter && "mx-auto",
          )}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
