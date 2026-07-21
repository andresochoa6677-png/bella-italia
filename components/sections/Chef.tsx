"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import { chefContent } from "@/lib/content";
import { fadeUp, frameReveal } from "@/lib/motion";
import { Section } from "@/components/ui/Section";
import { SmartImage } from "@/components/ui/SmartImage";

/**
 * Chef Section — a warm, storytelling spread on deep olive. A large framed
 * portrait with a vignette, an oversized italic pull-quote, a signed
 * attribution, the bio, and refined accolade stat blocks.
 */
export function Chef() {
  return (
    <Section id="chef" background="olive" ariaLabel="Meet the chef">
      <div className="grid items-center gap-16 lg:grid-cols-[5fr_7fr] lg:gap-20">
        {/* Portrait */}
        <motion.div variants={frameReveal} className="relative">
          {/* Olive offset frame */}
          <div
            className="absolute -inset-3 -z-10 -translate-x-4 translate-y-4 rounded-[2rem] bg-cream/10"
            aria-hidden="true"
          />
          <div className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem] shadow-[var(--shadow-card)]">
            <SmartImage
              src={chefContent.image}
              alt={`Portrait of ${chefContent.name}, ${chefContent.role}`}
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="h-full w-full"
            />
            {/* Warm vignette for depth on the dark section */}
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-olive-deep/70 via-transparent to-olive-deep/20"
              aria-hidden="true"
            />
            {/* Signature tag */}
            <div className="absolute bottom-5 left-5 rounded-full border border-cream/25 bg-olive-deep/60 px-4 py-1.5 backdrop-blur">
              <span className="font-display text-sm italic text-cream">
                {chefContent.name}
              </span>
            </div>
          </div>
        </motion.div>

        {/* Bio */}
        <div className="flex flex-col gap-7">
          <motion.span
            variants={fadeUp}
            className="inline-flex items-center gap-3 text-[0.7rem] font-semibold uppercase tracking-[0.32em] text-terracotta"
          >
            <span className="h-px w-8 bg-current opacity-70" aria-hidden="true" />
            {chefContent.eyebrow}
          </motion.span>

          <motion.div variants={fadeUp}>
            <Quote size={44} className="text-terracotta/80" aria-hidden="true" />
            <blockquote className="mt-5 font-display text-3xl leading-snug text-cream sm:text-4xl text-balance">
              <span className="italic">{chefContent.philosophy}</span>
            </blockquote>
          </motion.div>

          <motion.div variants={fadeUp} className="border-l-2 border-terracotta pl-5">
            <p className="font-display text-2xl text-cream">{chefContent.name}</p>
            <p className="mt-1 text-[0.7rem] font-semibold uppercase tracking-[0.28em] text-cream/60">
              {chefContent.role}
            </p>
          </motion.div>

          <motion.div
            variants={fadeUp}
            className="grid gap-5 text-sm leading-relaxed text-cream/75 sm:grid-cols-2 text-pretty"
          >
            {chefContent.bio.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </motion.div>

          <motion.dl
            variants={fadeUp}
            className="mt-2 grid grid-cols-3 gap-4 border-t border-cream/15 pt-7"
          >
            {chefContent.accolades.map((c) => (
              <div key={c.label}>
                <dt className="font-display text-3xl text-terracotta sm:text-4xl">
                  {c.value}
                </dt>
                <dd className="mt-1.5 text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-cream/60">
                  {c.label}
                </dd>
              </div>
            ))}
          </motion.dl>
        </div>
      </div>
    </Section>
  );
}
