"use client";

import { motion } from "framer-motion";
import { galleryImages } from "@/lib/content";
import { fadeUp, staggerEditorial } from "@/lib/motion";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SmartImage } from "@/components/ui/SmartImage";
import { cn } from "@/lib/cn";

/**
 * Restaurant Gallery — an editorial masonry of interior, dishes, and moments.
 *
 * Items span varied rows/columns for editorial rhythm. Each frame reveals with
 * a soft scale-in; on hover the image gently zooms while a caption fades up
 * from the bottom. No heavyweight masonry library — pure CSS grid spans.
 */
export function Gallery() {
  return (
    <Section id="gallery" background="surface" ariaLabel="Restaurant gallery">
      <SectionHeading
        eyebrow="Galleria"
        title="A look"
        titleAccent="inside"
        subtitle="The dining room, the kitchen, and the plates that come out of it."
        align="center"
      />

      <motion.div
        variants={staggerEditorial}
        className="mx-auto mt-14 grid max-w-6xl auto-rows-[180px] grid-cols-2 gap-4 sm:auto-rows-[220px] md:grid-cols-4"
      >
        {galleryImages.map((img, i) => {
          // Editorial rhythm: a couple of items take a double span.
          const featured = i === 0 || i === 3;
          const tall = i === 5;
          return (
            <motion.figure
              key={img.id}
              variants={fadeUp}
              className={cn(
                "group relative overflow-hidden rounded-2xl shadow-[var(--shadow-soft)]",
                featured && "row-span-2 sm:col-span-2",
                tall && "row-span-2",
              )}
            >
              <SmartImage
                src={img.src}
                alt={img.alt}
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className="h-full w-full transition-transform duration-[1.4s] ease-out group-hover:scale-110"
              />
              {/* Bottom gradient for caption legibility */}
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-wine-deep/75 via-wine-deep/10 to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-100"
                aria-hidden="true"
              />
              {/* Index marker */}
              <span
                className="absolute left-4 top-4 font-display text-xs italic text-cream/80"
                aria-hidden="true"
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-2 p-5 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                <span className="block max-w-[80%] font-display text-sm italic text-cream">
                  {img.alt}
                </span>
              </figcaption>
            </motion.figure>
          );
        })}
      </motion.div>
    </Section>
  );
}
