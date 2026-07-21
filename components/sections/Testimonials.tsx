"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import { testimonials } from "@/lib/content";
import { fadeUp, easeOut } from "@/lib/motion";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/cn";

/**
 * Testimonials — a refined single-card carousel. A large quotation mark, an
 * italic serif quote, gold stars, and elegant prev/next + dot controls.
 * Auto-advances, pausing on hover/focus.
 */
const AUTOPLAY_MS = 7000;

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = testimonials.length;

  const go = useCallback(
    (next: number) => setIndex(((next % count) + count) % count),
    [count],
  );

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % count), AUTOPLAY_MS);
    return () => clearInterval(id);
  }, [paused, count]);

  const current = testimonials[index];

  return (
    <Section id="testimonials" background="surface" ariaLabel="Guest testimonials">
      <SectionHeading
        eyebrow="Recensioni"
        title="What our"
        titleAccent="guests say"
        align="center"
      />

      <motion.div
        variants={fadeUp}
        className="relative mx-auto mt-14 max-w-3xl"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocusCapture={() => setPaused(true)}
        onBlurCapture={() => setPaused(false)}
      >
        {/* Ornamental frame */}
        <span className="ornament mb-8" aria-hidden="true">
          <span className="ornament__glyph" />
        </span>

        <div
          className="relative min-h-[280px] sm:min-h-[240px]"
          role="region"
          aria-roledescription="carousel"
          aria-label="Guest testimonials"
        >
          <AnimatePresence mode="wait">
            <motion.figure
              key={current.id}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -24 }}
              transition={{ duration: 0.5, ease: easeOut }}
              className="flex flex-col items-center gap-6 text-center"
              aria-live="polite"
            >
              <Quote size={40} className="text-terracotta/50" aria-hidden="true" />
              <div
                className="flex"
                aria-label={`${current.rating} out of 5 stars`}
              >
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    className={cn(
                      "text-gold",
                      i < current.rating ? "fill-current" : "text-sand-strong",
                    )}
                  />
                ))}
              </div>
              <blockquote className="font-display text-2xl italic leading-relaxed text-foreground text-balance sm:text-3xl">
                &ldquo;{current.quote}&rdquo;
              </blockquote>
              <figcaption>
                <p className="font-display text-lg text-foreground">
                  {current.author}
                </p>
                <p className="mt-1 text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-terracotta">
                  {current.detail}
                </p>
              </figcaption>
            </motion.figure>
          </AnimatePresence>
        </div>

        {/* Controls */}
        <div className="mt-10 flex items-center justify-center gap-6">
          <button
            type="button"
            onClick={() => go(index - 1)}
            className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-sand-strong text-foreground transition-all duration-300 hover:-translate-y-0.5 hover:border-terracotta hover:text-terracotta hover:shadow-[var(--shadow-soft)]"
            aria-label="Previous testimonial"
          >
            <ChevronLeft size={20} />
          </button>

          <div
            className="flex gap-2"
            role="tablist"
            aria-label="Choose testimonial"
          >
            {testimonials.map((t, i) => (
              <button
                key={t.id}
                role="tab"
                aria-selected={i === index}
                aria-label={`Show testimonial ${i + 1}`}
                onClick={() => go(i)}
                className={cn(
                  "h-2 rounded-full transition-all duration-300",
                  i === index
                    ? "w-8 bg-terracotta"
                    : "w-2 bg-sand-strong hover:bg-taupe/60",
                )}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={() => go(index + 1)}
            className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-sand-strong text-foreground transition-all duration-300 hover:-translate-y-0.5 hover:border-terracotta hover:text-terracotta hover:shadow-[var(--shadow-soft)]"
            aria-label="Next testimonial"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </motion.div>
    </Section>
  );
}
