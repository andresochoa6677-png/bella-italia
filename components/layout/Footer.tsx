import Link from "next/link";
import { Camera, ThumbsUp, Send, MapPin, Phone, Mail, ArrowUp } from "lucide-react";
import { navItems, siteConfig } from "@/lib/site-config";
import { Container } from "@/components/ui/Container";

/**
 * Site footer: brand blurb, quick links, hours, and contact details.
 * Mirrors the JSON-LD structured data so the two never drift.
 *
 * Editorial treatment: deep wine-deep background, a tri-color top accent, an
 * ornament divider, refined column headings, and a back-to-top affordance.
 */
export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative bg-wine-deep text-cream">
      {/* Tri-color top accent */}
      <div
        className="h-1 w-full bg-gradient-to-r from-terracotta via-gold to-olive"
        aria-hidden="true"
      />
      <Container as="div" className="py-16 sm:py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-1">
            <p className="font-display text-3xl text-cream">{siteConfig.name}</p>
            <p className="mt-1.5 text-[0.65rem] font-semibold uppercase tracking-[0.28em] text-terracotta">
              {siteConfig.tagline}
            </p>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-cream/70 text-pretty">
              Authentic Italian cuisine, wood-fired pizza, and handmade pasta
              since {siteConfig.foundedYear}.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <SocialLink href={siteConfig.social.instagram} label="Instagram">
                <Camera size={17} />
              </SocialLink>
              <SocialLink href={siteConfig.social.facebook} label="Facebook">
                <ThumbsUp size={17} />
              </SocialLink>
              <SocialLink href={siteConfig.social.twitter} label="Twitter">
                <Send size={17} />
              </SocialLink>
            </div>
          </div>

          {/* Quick links */}
          <nav aria-label="Footer" className="flex flex-col gap-3">
            <FooterHeading>Explore</FooterHeading>
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="w-fit text-sm text-cream/70 transition-colors hover:text-terracotta"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Hours */}
          <div className="flex flex-col gap-3">
            <FooterHeading>Hours</FooterHeading>
            {siteConfig.hours.map((h) => (
              <div
                key={h.day}
                className="flex items-baseline justify-between gap-4 text-sm"
              >
                <span className="text-cream/70">{h.day}</span>
                <span className="text-right font-display text-sm text-cream">
                  {h.time}
                </span>
              </div>
            ))}
          </div>

          {/* Contact */}
          <div className="flex flex-col gap-4">
            <FooterHeading>Contact</FooterHeading>
            <FooterContactRow icon={<MapPin size={15} />}>
              <span>{siteConfig.addressLine}</span>
            </FooterContactRow>
            <FooterContactRow icon={<Phone size={15} />}>
              <a href={siteConfig.phoneHref} className="transition-colors hover:text-terracotta">
                {siteConfig.phone}
              </a>
            </FooterContactRow>
            <FooterContactRow icon={<Mail size={15} />}>
              <a href={siteConfig.emailHref} className="transition-colors hover:text-terracotta">
                {siteConfig.email}
              </a>
            </FooterContactRow>
          </div>
        </div>

        {/* Ornament divider */}
        <div className="mt-14 flex justify-center">
          <span className="ornament" aria-hidden="true">
            <span className="ornament__glyph" />
          </span>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 text-xs text-cream/60 sm:flex-row">
          <p>© {year} {siteConfig.name}. All rights reserved.</p>
          <p className="flex items-center gap-2">
            Made with respect for the ingredient.
            <span aria-hidden="true">🍷</span>
          </p>
          <a
            href="#top"
            className="group inline-flex items-center gap-2 text-[0.65rem] font-semibold uppercase tracking-[0.24em] text-cream/70 transition-colors hover:text-terracotta"
          >
            Back to top
            <span className="flex h-7 w-7 items-center justify-center rounded-full border border-cream/20 transition-all group-hover:-translate-y-0.5 group-hover:border-terracotta group-hover:text-terracotta">
              <ArrowUp size={13} />
            </span>
          </a>
        </div>
      </Container>
    </footer>
  );
}

function FooterHeading({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="mb-2 text-[0.65rem] font-semibold uppercase tracking-[0.28em] text-cream">
      {children}
    </h3>
  );
}

function SocialLink({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-cream/20 text-cream/80 transition-all duration-300 hover:-translate-y-0.5 hover:border-terracotta hover:text-terracotta"
    >
      {children}
    </a>
  );
}

function FooterContactRow({
  icon,
  children,
}: {
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-start gap-3 text-sm text-cream/70">
      <span className="mt-0.5 text-terracotta" aria-hidden="true">
        {icon}
      </span>
      <span className="text-cream/90">{children}</span>
    </div>
  );
}
