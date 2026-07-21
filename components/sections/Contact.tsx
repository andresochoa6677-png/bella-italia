"use client";

import { motion } from "framer-motion";
import { ArrowRight, Clock, Mail, MapPin, Phone } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { fadeUp } from "@/lib/motion";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";

/**
 * Contact — location, hours, and direct contact details paired with a map.
 * Uses an embedded OpenStreetMap iframe (no API key required).
 *
 * Editorial treatment: a sticky info column with icon badges and divided
 * opening hours, beside a framed, softly-shadowed map.
 */
export function Contact() {
  const { latitude, longitude } = siteConfig.geo;
  const bbox = `${longitude - 0.01},${latitude - 0.007},${longitude + 0.01},${latitude + 0.007}`;
  const mapSrc = `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${latitude},${longitude}`;

  return (
    <Section id="contact" ariaLabel="Contact and location">
      <SectionHeading
        eyebrow="Contatti"
        title="Find"
        titleAccent="us"
        subtitle={`We're in the heart of ${siteConfig.address.city}. Reservations recommended for dinner and weekends.`}
      />

      <div className="mt-14 grid gap-12 lg:grid-cols-2 lg:gap-16">
        {/* Info */}
        <motion.div variants={fadeUp} className="flex flex-col gap-9">
          <ContactRow icon={<MapPin size={18} />} title="Address">
            <p className="text-muted">{siteConfig.addressLine}</p>
            <p className="text-muted">
              {siteConfig.address.city}, {siteConfig.address.region}{" "}
              {siteConfig.address.postalCode}
            </p>
          </ContactRow>

          <ContactRow icon={<Phone size={18} />} title="Phone">
            <a
              href={siteConfig.phoneHref}
              className="text-muted transition-colors hover:text-terracotta"
            >
              {siteConfig.phone}
            </a>
          </ContactRow>

          <ContactRow icon={<Mail size={18} />} title="Email">
            <a
              href={siteConfig.emailHref}
              className="text-muted transition-colors hover:text-terracotta"
            >
              {siteConfig.email}
            </a>
          </ContactRow>

          <ContactRow icon={<Clock size={18} />} title="Opening hours">
            <ul className="flex flex-col divide-y divide-sand-strong">
              {siteConfig.hours.map((h) => (
                <li
                  key={h.day}
                  className="flex justify-between gap-6 py-2 text-muted"
                >
                  <span>{h.day}</span>
                  <span className="font-display text-sm text-foreground">{h.time}</span>
                </li>
              ))}
            </ul>
          </ContactRow>

          <Button href="#reserve" size="lg" rightIcon={<ArrowRight size={18} />}>
            Reserve a table
          </Button>
        </motion.div>

        {/* Map */}
        <motion.div
          variants={fadeUp}
          className="overflow-hidden rounded-[1.75rem] border border-sand shadow-[var(--shadow-card)]"
        >
          <iframe
            title={`Map showing the location of ${siteConfig.name}`}
            src={mapSrc}
            className="h-full min-h-[420px] w-full grayscale-[0.25]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </motion.div>
      </div>
    </Section>
  );
}

function ContactRow({
  icon,
  title,
  children,
}: {
  icon: React.ReactNode;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex gap-5">
      <span
        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-sand-strong bg-ivory text-terracotta"
        aria-hidden="true"
      >
        {icon}
      </span>
      <div className="flex flex-col gap-2">
        <h3 className="text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-taupe">
          {title}
        </h3>
        <div className="text-sm leading-relaxed">{children}</div>
      </div>
    </div>
  );
}
