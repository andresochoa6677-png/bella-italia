"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { faqItems } from "@/lib/content";
import { fadeUp, staggerContainerFast, easeOut } from "@/lib/motion";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/cn";

/**
 * FAQ — accessible accordion (disclosure pattern).
 * Only one panel open at a time; toggling closes the previous.
 *
 * Editorial treatment: a sticky intro column beside a bordered, divided list.
 */
export function FAQ() {
  const [open, setOpen] = useState<string | null>(faqItems[0]?.id ?? null);

  return (
    <Section id="faq" ariaLabel="Frequently asked questions">
      <div className="grid gap-12 lg:grid-cols-[5fr_7fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading
            eyebrow="Domande frequenti"
            title="Good to"
            titleAccent="know"
            subtitle="The basics before you visit. Still have a question? Give us a call — we're happy to help."
          />
          <motion.div variants={fadeUp} className="mt-8 hidden lg:block">
            <span className="ornament" aria-hidden="true">
              <span className="ornament__glyph" />
            </span>
          </motion.div>
        </div>

        <motion.dl
          variants={staggerContainerFast}
          className="divide-y divide-sand-strong border-y border-sand-strong"
        >
          {faqItems.map((faq) => {
            const isOpen = open === faq.id;
            return (
              <motion.div key={faq.id} variants={fadeUp}>
                <dt>
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : faq.id)}
                    className="group flex w-full items-center justify-between gap-6 py-6 text-left transition-colors hover:text-terracotta"
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${faq.id}`}
                    id={`faq-trigger-${faq.id}`}
                  >
                    <span className="font-display text-lg leading-snug text-foreground text-balance sm:text-xl">
                      {faq.question}
                    </span>
                    <span
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-sand-strong text-foreground transition-all duration-300 group-hover:border-terracotta group-hover:text-terracotta"
                      aria-hidden="true"
                    >
                      <Plus
                        size={16}
                        className={cn(
                          "transition-transform duration-300",
                          isOpen && "rotate-45",
                        )}
                      />
                    </span>
                  </button>
                </dt>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.dd
                      key="content"
                      id={`faq-panel-${faq.id}`}
                      role="region"
                      aria-labelledby={`faq-trigger-${faq.id}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: easeOut }}
                      className="overflow-hidden"
                    >
                      <p className="pb-6 pr-12 text-sm leading-relaxed text-muted text-pretty sm:text-base">
                        {faq.answer}
                      </p>
                    </motion.dd>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </motion.dl>
      </div>
    </Section>
  );
}
