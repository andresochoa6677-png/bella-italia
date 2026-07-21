"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { signatureDishes } from "@/lib/content";
import { fadeUp, staggerEditorial } from "@/lib/motion";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SmartImage } from "@/components/ui/SmartImage";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

/**
 * Signature Dishes — a Michelin-menu editorial grid of the house's standout
 * plates. Image-dominant cards with a numbered index, elegant price set in
 * display serif, and a slow image reveal + hover zoom.
 */
export function SignatureDishes() {
  return (
    <Section id="signature-dishes" background="surface" ariaLabel="Signature dishes">
      <div className="flex flex-col gap-6">
        <SectionHeading
          eyebrow="Piatti firma"
          title="Dishes worth"
          titleAccent="the trip"
          subtitle="A rotating selection of what the kitchen is most proud of right now — built on recipes that haven't changed in decades."
        />
      </div>

      <motion.div
        variants={staggerEditorial}
        className="mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-3"
      >
        {signatureDishes.map((dish, i) => (
          <motion.article
            key={dish.id}
            variants={fadeUp}
            className="group relative flex flex-col overflow-hidden rounded-[1.5rem] border border-sand bg-ivory shadow-[var(--shadow-soft)] transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[var(--shadow-card)]"
          >
            {/* Image */}
            <div className="relative aspect-[5/4] overflow-hidden">
              <SmartImage
                src={dish.image}
                alt={`${dish.name} — authentic Italian ${dish.tags.join(", ").toLowerCase()}`}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="h-full w-full transition-transform duration-[1.2s] ease-out group-hover:scale-110"
              />
              {/* Bottom gradient for price legibility */}
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-wine-deep/55 via-transparent to-transparent"
                aria-hidden="true"
              />
              {/* Numbered index */}
              <span
                className="absolute left-4 top-4 font-display text-sm italic text-cream/90"
                aria-hidden="true"
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              {/* Price */}
              <span className="absolute bottom-4 right-4 rounded-full bg-ivory/95 px-4 py-1.5 font-display text-lg text-terracotta shadow-[var(--shadow-soft)] backdrop-blur">
                {dish.price}
              </span>
            </div>

            {/* Body */}
            <div className="flex flex-1 flex-col gap-3 p-7">
              <div>
                <h3 className="font-display text-2xl leading-tight text-foreground">
                  {dish.name}
                </h3>
                {dish.italianName && (
                  <p className="mt-1 font-display text-sm italic text-terracotta">
                    {dish.italianName}
                  </p>
                )}
              </div>
              <p className="flex-1 text-sm leading-relaxed text-muted text-pretty">
                {dish.description}
              </p>
              <div className="flex flex-wrap gap-2 pt-2">
                {dish.tags.map((tag) => (
                  <Badge key={tag} variant="accent">
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>

            {/* Hover accent line */}
            <span
              className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-terracotta transition-transform duration-500 group-hover:scale-x-100"
              aria-hidden="true"
            />
          </motion.article>
        ))}
      </motion.div>

      <motion.div variants={fadeUp} className="mt-14 flex flex-col items-center gap-6">
        <span className="ornament" aria-hidden="true">
          <span className="ornament__glyph" />
        </span>
        <Button href="#menu" variant="outline" rightIcon={<ArrowRight size={16} />}>
          See the full menu
        </Button>
      </motion.div>
    </Section>
  );
}
