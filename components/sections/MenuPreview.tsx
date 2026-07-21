"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { menuCategories, type MenuItem } from "@/lib/content";
import { fadeUp, staggerContainerFast } from "@/lib/motion";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/cn";

/**
 * Full Menu Preview — an editorial menu card, tabbed by category.
 *
 * Rendered as a warm "paper" panel with elegant underline tabs, numbered
 * items, and dotted leader lines between dish name and price — the feel of a
 * printed Italian menu. Designed to be swapped for a real data source.
 */
export function MenuPreview() {
  const [active, setActive] = useState(menuCategories[0].id);

  const activeCategory = menuCategories.find((m) => m.id === active) ?? menuCategories[0];

  return (
    <Section id="menu" ariaLabel="Menu preview">
      <div className="flex flex-col items-center gap-6 text-center">
        <SectionHeading
          eyebrow="Il menù"
          title="From our"
          titleAccent="kitchen"
          subtitle="A focused, seasonal menu rooted in regional Italian cooking. Ask about tonight's specials and the daily handmade pasta."
          align="center"
        />
      </div>

      {/* Paper menu panel */}
      <motion.div
        variants={fadeUp}
        className="relative mx-auto mt-14 max-w-5xl overflow-hidden rounded-[2rem] border border-sand bg-ivory shadow-[var(--shadow-card)]"
      >
        {/* Decorative top border accent */}
        <div className="h-1.5 w-full bg-gradient-to-r from-terracotta via-gold to-olive" aria-hidden="true" />

        <div className="px-6 py-10 sm:px-12 sm:py-14">
          {/* Category title row */}
          <div className="flex flex-col items-center text-center">
            <span className="text-[0.7rem] font-semibold uppercase tracking-[0.32em] text-terracotta">
              {activeCategory.italianTitle}
            </span>
            <h3 className="mt-2 font-display text-4xl text-foreground sm:text-5xl">
              {activeCategory.title}
            </h3>
            {activeCategory.note && (
              <p className="mt-3 font-display text-sm italic text-muted">
                {activeCategory.note}
              </p>
            )}
            <span className="ornament mt-5" aria-hidden="true">
              <span className="ornament__glyph" />
            </span>
          </div>

          {/* Tabs */}
          <motion.div
            variants={fadeUp}
            role="tablist"
            aria-label="Menu categories"
            className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 border-b border-sand pb-5"
          >
            {menuCategories.map((category) => (
              <button
                key={category.id}
                role="tab"
                aria-selected={category.id === active}
                aria-controls={`panel-${category.id}`}
                id={`tab-${category.id}`}
                onClick={() => setActive(category.id)}
                className={cn(
                  "relative pb-1 text-sm font-medium uppercase tracking-[0.18em] transition-colors duration-300",
                  category.id === active
                    ? "text-terracotta"
                    : "text-taupe hover:text-foreground",
                )}
              >
                {category.title}
                {category.id === active && (
                  <motion.span
                    layoutId="menu-tab-underline"
                    className="absolute -bottom-[1.25rem] left-0 h-0.5 w-full bg-terracotta"
                    aria-hidden="true"
                  />
                )}
              </button>
            ))}
          </motion.div>

          {/* Panel */}
          <div
            id={`panel-${activeCategory.id}`}
            role="tabpanel"
            aria-labelledby={`tab-${activeCategory.id}`}
            className="mt-10"
          >
            <AnimatePresence mode="wait">
              <motion.ul
                key={activeCategory.id}
                variants={staggerContainerFast}
                initial="hidden"
                animate="visible"
                exit={{ opacity: 0, y: 8 }}
                className="grid gap-x-14 gap-y-7 md:grid-cols-2"
              >
                {activeCategory.items.map((item, i) => (
                  <MenuItemRow key={item.name} item={item} index={i} />
                ))}
              </motion.ul>
            </AnimatePresence>
          </div>
        </div>
      </motion.div>

      <motion.p variants={fadeUp} className="mt-8 text-center font-display text-sm italic text-muted">
        Prices in USD. A 20% service charge applies to parties of six or more.
      </motion.p>
    </Section>
  );
}

function MenuItemRow({ item, index }: { item: MenuItem; index: number }) {
  return (
    <motion.li variants={fadeUp} className="flex flex-col gap-1.5">
      <div className="flex items-baseline gap-2">
        <span
          className="font-display text-xs italic text-sand-strong"
          aria-hidden="true"
        >
          {String(index + 1).padStart(2, "0")}
        </span>
        <h4 className="font-display text-lg text-foreground">{item.name}</h4>
        {item.italianName && (
          <span className="font-display text-xs italic text-terracotta">
            · {item.italianName}
          </span>
        )}
        <span className="leader" aria-hidden="true" />
        <span className="font-display text-lg text-olive">{item.price}</span>
      </div>
      {item.description && (
        <p className="pl-6 text-sm leading-relaxed text-muted text-pretty">
          {item.description}
        </p>
      )}
      {item.markers && item.markers.length > 0 && (
        <div className="flex flex-wrap gap-2 pl-6 pt-1">
          {item.markers.map((marker) => (
            <Badge key={marker} variant={marker === "signature" ? "gold" : "default"}>
              {marker}
            </Badge>
          ))}
        </div>
      )}
    </motion.li>
  );
}
