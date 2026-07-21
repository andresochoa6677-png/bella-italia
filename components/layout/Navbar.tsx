"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { navItems, siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/cn";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

/**
 * Sticky site navigation.
 *
 * - Transparent over the hero, gains a solid background + border after scroll.
 * - Renders a compact logo, the primary nav links (desktop), and the
 *   reservation CTA.
 * - Mobile menu is handled by the co-located MobileNav component.
 */
export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  // Toggle the "scrolled" style once the user moves past the hero top.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Prevent body scroll when the mobile menu is open.
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled
          ? "border-b border-sand/70 bg-ivory/85 backdrop-blur-xl supports-[backdrop-filter]:bg-ivory/70 shadow-[0_1px_30px_-12px_rgba(74,56,32,0.18)]"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <Container as="div" className="flex h-[4.5rem] items-center justify-between sm:h-20">
        {/* Logo */}
        <Link
          href="/"
          className="group flex items-center gap-3"
          aria-label={`${siteConfig.name} home`}
        >
          <span
            className={cn(
              "flex h-9 w-9 items-center justify-center rounded-full border transition-colors duration-300",
              scrolled
                ? "border-terracotta/40 text-terracotta"
                : "border-cream/40 text-cream",
            )}
            aria-hidden="true"
          >
            <span className="font-display text-lg italic leading-none">B</span>
          </span>
          <span className="flex flex-col leading-none">
            <span
              className={cn(
                "font-display text-xl font-semibold tracking-tight transition-colors duration-300 sm:text-2xl",
                scrolled ? "text-foreground" : "text-cream",
              )}
            >
              {siteConfig.name}
            </span>
            <span
              className={cn(
                "mt-0.5 text-[0.6rem] font-medium uppercase tracking-[0.3em] transition-colors duration-300",
                scrolled ? "text-taupe" : "text-cream/70",
              )}
            >
              Cucina · dal 1987
            </span>
          </span>
        </Link>

        {/* Desktop nav */}
        <nav aria-label="Primary" className="hidden items-center gap-8 lg:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "group relative text-sm font-medium transition-colors duration-300",
                scrolled
                  ? "text-foreground/80 hover:text-terracotta"
                  : "text-cream/85 hover:text-cream",
              )}
            >
              {item.label}
              <span
                className={cn(
                  "absolute -bottom-1.5 left-0 h-px w-0 transition-all duration-300 ease-out group-hover:w-full",
                  scrolled ? "bg-terracotta" : "bg-cream",
                )}
                aria-hidden="true"
              />
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Button
            href="#reserve"
            size="sm"
            className={cn(
              "hidden transition-all duration-300 sm:inline-flex",
              !scrolled && "border-cream/40 text-cream hover:bg-cream/10 hover:text-cream hover:border-cream",
            )}
            variant={scrolled ? "primary" : "outline"}
          >
            Reserve
          </Button>

          {/* Mobile toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className={cn(
              "inline-flex h-11 w-11 items-center justify-center rounded-full transition-colors lg:hidden",
              scrolled ? "text-foreground hover:bg-cream" : "text-cream hover:bg-cream/10",
            )}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </Container>

      <MobileNav open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </header>
  );
}

/** Slide-down mobile navigation panel. */
function MobileNav({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 top-[4.5rem] z-40 bg-wine-deep/50 backdrop-blur-sm lg:hidden sm:top-20"
            onClick={onClose}
            aria-hidden="true"
          />
          <motion.nav
            key="panel"
            id="mobile-nav"
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-0 top-[4.5rem] z-50 border-b border-sand bg-ivory/97 shadow-[var(--shadow-card)] backdrop-blur-xl lg:hidden sm:top-20"
            aria-label="Mobile"
          >
            <Container as="div" className="flex flex-col gap-1 py-5">
              {navItems.map((item, i) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.04 * i + 0.05 }}
                >
                  <Link
                    href={item.href}
                    onClick={onClose}
                    className="flex items-baseline justify-between rounded-xl px-4 py-3 text-lg font-medium text-foreground/90 transition-colors hover:bg-cream hover:text-terracotta"
                  >
                    {item.label}
                    <span className="text-[0.65rem] uppercase tracking-[0.25em] text-taupe">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </Link>
                </motion.div>
              ))}
              <Button
                href="#reserve"
                size="md"
                fullWidth
                className="mt-4"
                onClick={onClose}
              >
                Reserve a table
              </Button>
            </Container>
          </motion.nav>
        </>
      )}
    </AnimatePresence>
  );
}
