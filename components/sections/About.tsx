"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { aboutContent } from "@/lib/content";
import { fadeUp, frameReveal } from "@/lib/motion";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SmartImage } from "@/components/ui/SmartImage";
import { Button } from "@/components/ui/Button";

/**
 * About — asymmetric editorial layout: a large portrait image with a
 * terracotta offset frame, an "Anno 1987" seal, a drop-capped story, and
 * refined stats with fine dividers.
 */
export function About() {
  return (
    <Section id="about" ariaLabel="About Bella Italia">
      <div className="grid items-center gap-16 lg:grid-cols-2 lg:gap-24">
        {/* Image */}
        <motion.div variants={frameReveal} className="relative order-2 lg:order-1">
          <div className="relative">
            {/* Terracotta offset frame */}
            <div
              className="absolute -inset-3 -z-10 translate-x-4 translate-y-4 rounded-[2rem] bg-terracotta/15"
              aria-hidden="true"
            />
            <div className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem] shadow-[var(--shadow-card)]">
              <SmartImage
                src={aboutContent.image}
                alt="Interior of Bella Italia with warm lighting and set tables"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="h-full w-full"
              />
              {/* Soft top vignette for depth */}
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-wine-deep/30 via-transparent to-transparent"
                aria-hidden="true"
              />
            </div>

            {/* Anno seal */}
            <motion.div
              variants={fadeUp}
              className="absolute -bottom-6 -right-2 flex h-28 w-28 flex-col items-center justify-center rounded-full border border-sand-strong bg-ivory text-center shadow-[var(--shadow-card)] sm:-right-6 sm:h-32 sm:w-32"
            >
              <span className="font-display text-3xl text-terracotta sm:text-4xl">
                {siteConfigFounded()}
              </span>
              <span className="mt-1 text-[0.55rem] font-semibold uppercase tracking-[0.22em] text-taupe">
                Anno di
                <br />
                fondazione
              </span>
            </motion.div>
          </div>
        </motion.div>

        {/* Copy */}
        <div className="order-1 flex flex-col gap-7 lg:order-2">
          <SectionHeading
            eyebrow={aboutContent.eyebrow}
            title="Three generations of"
            titleAccent="Italian hospitality"
          />

          <motion.p
            variants={fadeUp}
            className="drop-cap text-lg leading-relaxed text-muted text-pretty"
          >
            {aboutContent.body[0]}
          </motion.p>

          {aboutContent.body.slice(1).map((paragraph, i) => (
            <motion.p
              key={i}
              variants={fadeUp}
              className="text-base leading-relaxed text-muted text-pretty"
            >
              {paragraph}
            </motion.p>
          ))}

          {/* Stats */}
          <motion.dl
            variants={fadeUp}
            className="mt-2 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-sand bg-sand sm:grid-cols-4"
          >
            {aboutContent.stats.map((stat) => (
              <div
                key={stat.label}
                className="flex flex-col items-center gap-1 bg-ivory px-4 py-6 text-center"
              >
                <dt className="font-display text-3xl text-olive sm:text-4xl">
                  {stat.value}
                </dt>
                <dd className="text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-taupe">
                  {stat.label}
                </dd>
              </div>
            ))}
          </motion.dl>

          <motion.div variants={fadeUp} className="mt-2 flex flex-col items-start gap-6">
            <span className="flex items-center gap-3 text-terracotta" aria-hidden="true">
              <span className="h-px w-12 bg-current" />
              <span className="ornament__glyph" />
              <span className="h-px w-12 bg-current" />
            </span>
            <Button href="#chef" variant="outline" rightIcon={<ArrowRight size={16} />}>
              Meet the chef
            </Button>
          </motion.div>
        </div>
      </div>
    </Section>
  );
}

function siteConfigFounded() {
  // Local helper to avoid importing siteConfig just for the year; keeps the
  // badge in sync with the data source of truth in aboutContent.stats.
  return aboutContent.stats.find((s) => s.label === "Established")?.value ?? "1987";
}
