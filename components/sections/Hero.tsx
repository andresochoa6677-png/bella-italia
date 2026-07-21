"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, ChevronDown, Star } from "lucide-react";
import { unsplash } from "@/lib/unsplash";
import { siteConfig } from "@/lib/site-config";
import { easeSoft } from "@/lib/motion";
import { Button } from "@/components/ui/Button";
import { SmartImage } from "@/components/ui/SmartImage";

/**
 * Hero — full-viewport immersive intro.
 *
 * Layered: a slowly scaling background food photograph, a warm cinematic
 * gradient for legibility, a faint radial glow, and a staggered editorial
 * headline with an italic accent word. A scroll indicator anchors the bottom.
 * The background drifts with a subtle parallax tied to scroll position.
 */
const heroImageId = "1551183053-bf91a1d81141"; // atmospheric Italian dining

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.14, delayChildren: 0.15 } },
};

const item = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 1, ease: easeSoft } },
};

export function Hero() {
  const { scrollY } = useScroll();
  // Subtle parallax: image drifts down + scales slightly as the user scrolls.
  const imageY = useTransform(scrollY, [0, 600], ["0%", "12%"]);
  const imageScale = useTransform(scrollY, [0, 600], [1.05, 1.15]);
  const contentY = useTransform(scrollY, [0, 500], ["0%", "18%"]);
  const contentOpacity = useTransform(scrollY, [0, 400], [1, 0]);

  return (
    <section
      id="top"
      aria-label="Welcome"
      className="relative flex min-h-[100svh] items-center overflow-hidden"
    >
      {/* Background image with parallax */}
      <motion.div className="absolute inset-0 -z-10" style={{ y: imageY, scale: imageScale }}>
        <SmartImage
          src={unsplash(heroImageId, { w: 1920, h: 1280, q: 72, fit: "crop", crop: "entropy" })}
          alt="Candlelit Italian restaurant dining room at night"
          fill
          priority
          sizes="100vw"
          className="absolute inset-0 h-full w-full"
        />
      </motion.div>

      {/* Cinematic overlay for legibility + warmth */}
      <div
        className="absolute inset-0 -z-10 bg-gradient-to-b from-wine-deep/80 via-wine-deep/45 to-wine-deep/85"
        aria-hidden="true"
      />
      {/* Warm radial glow behind the headline */}
      <div
        className="absolute inset-0 -z-10 bg-[radial-gradient(900px_500px_at_30%_45%,rgba(194,96,61,0.22),transparent_65%)]"
        aria-hidden="true"
      />
      {/* Subtle grain for atmosphere */}
      <div className="grain absolute inset-0 -z-10" aria-hidden="true" />

      <div className="mx-auto w-full max-w-[var(--container-content)] px-6 py-32 sm:px-8 lg:px-12">
        <motion.div
          variants={container}
          initial="hidden"
          animate="visible"
          style={{ y: contentY, opacity: contentOpacity }}
          className="max-w-3xl text-cream"
        >
          <motion.div
            variants={item}
            className="mb-7 inline-flex items-center gap-3 rounded-full border border-cream/20 bg-cream/5 px-4 py-2 backdrop-blur-md"
          >
            <span className="flex" aria-hidden="true">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} size={12} className="fill-current text-gold" />
              ))}
            </span>
            <span className="text-[0.65rem] font-semibold uppercase tracking-[0.28em] text-cream/85">
              Established {siteConfig.foundedYear} · {siteConfig.address.city}
            </span>
          </motion.div>

          <motion.h1
            variants={item}
            className="font-display text-6xl leading-[0.98] sm:text-7xl lg:text-[5.5rem] text-balance"
          >
            A taste of <span className="italic text-terracotta">Italy</span>,
            <br className="hidden sm:block" /> served since {siteConfig.foundedYear}.
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-7 max-w-xl text-lg leading-relaxed text-cream/85 sm:text-xl text-pretty"
          >
            Wood-fired pizza, hand-rolled pasta, and regional Italian wines —
            three generations of recipes, cooked with respect for the ingredient.
          </motion.p>

          <motion.div variants={item} className="mt-10 flex flex-wrap items-center gap-4">
            <Button href="#reserve" size="lg" rightIcon={<ArrowRight size={18} />}>
              Reserve a table
            </Button>
            <Button
              href="#menu"
              size="lg"
              variant="outline"
              className="border-cream/30 text-cream hover:bg-cream/10 hover:border-cream/60 hover:text-cream"
            >
              View the menu
            </Button>
          </motion.div>

          <motion.dl
            variants={item}
            className="mt-14 grid max-w-xl grid-cols-3 gap-6 border-t border-cream/15 pt-7"
          >
            <Stat term="Handmade pasta" detail="Made fresh daily" />
            <Stat term="Wood-fired" detail="Naples-style pizza" />
            <Stat term="Small-grower" detail="Italian wine list" />
          </motion.dl>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.a
        href="#about"
        aria-label="Scroll to explore"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 1 }}
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-cream/60 transition-colors hover:text-cream sm:flex"
      >
        <span className="text-[0.6rem] font-semibold uppercase tracking-[0.3em]">
          Scroll
        </span>
        <motion.span
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          aria-hidden="true"
        >
          <ChevronDown size={18} />
        </motion.span>
      </motion.a>
    </section>
  );
}

function Stat({ term, detail }: { term: string; detail: string }) {
  return (
    <div>
      <dt className="font-display text-base text-cream">{term}</dt>
      <dd className="mt-1 text-xs text-cream/65">{detail}</dd>
    </div>
  );
}
