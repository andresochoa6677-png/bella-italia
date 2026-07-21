<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Bella Italia — Project Memory

## Stack & Versions
- Next.js **15.5.21** (App Router) — NOT Next 16, user explicitly requested 15.
- React 19, TypeScript, Tailwind CSS **v4** (uses `@theme inline` in `app/globals.css`, not `tailwind.config.js`).
- `framer-motion` for animations; `lucide-react` **1.25.0** for icons.
- `eslint-config-next` is v16 (version mismatch with Next 15, but works).

## Architecture
- `app/page.tsx` is a **Server Component** that imports client sections.
- Sections live in `components/sections/` (Hero, About, SignatureDishes, MenuPreview, Chef, Gallery, Testimonials, ReservationCTA, FAQ, Contact) + `components/layout/` (Navbar, Footer) + `components/JsonLd.tsx`.
- UI primitives in `components/ui/`: Container, Section, SectionHeading, Button, SmartImage, Reveal, Badge.
- `lib/`: `cn.ts`, `motion.ts`, `content.ts` (all restaurant content), `site-config.ts`, `unsplash.ts`, `use-reservation.ts`.
- Design tokens are in `globals.css` via `@theme inline`: `--color-background`, `--color-foreground`, `--color-muted`, `--color-border`, `--color-accent`, `--color-accent-foreground`, `--color-surface`.

## Key Gotchas Learned
1. **`lucide-react` 1.x removed brand icons** (Instagram, Facebook, Twitter). Use generic icons instead: Camera, ThumbsUp, Send.
2. **Polymorphic Button must strip custom props** before spreading onto the DOM `<button>`. `variant`, `size`, `fullWidth`, `leftIcon`, `rightIcon` will trigger "React does not recognize the X prop" runtime warnings if leaked. See the destructure in `Button.tsx`.
3. **`siteConfig.address.city`** — the city is nested under `address`, not top-level on `siteConfig`.
4. **ESLint underscore-ignored vars**: `eslint.config.mjs` has a rule override so `^_`-prefixed params/vars/caught-errors are allowed (used for stub params awaiting future integration, e.g. `_payload` in `use-reservation.ts`).
5. **`use-reservation.ts` is a stub** — returns a fake `BI-<base36>` confirmation ID after a 900ms delay. Marked with TODO for real `/api/reservations` integration. This is intentional and prepared for the booking-integration requirement.
6. **Images use real Unsplash remote URLs** (not local `/public/images`). `next.config.ts` has the Unsplash remote pattern. `public/images/` exists but is empty.
7. Mobile nav closes via `onClick` on link clicks (Navbar) — no `usePathname` route-change effect needed.

## Commands
- `npx next dev` — dev server
- `npx next build` — production build (currently ~2.6s compile, 5 static pages, 169 kB First Load JS on `/`)
- `npx tsc --noEmit` — typecheck
- `npx eslint` — lint (clean)

## Status (as of last session)
Build, typecheck, and lint all pass clean. Dev server returns HTTP 200 with all 9 section anchors, ~190 Unsplash image refs, JSON-LD structured data, and SEO `<title>`/description present. No runtime warnings. UI is functional but intentionally NOT visually designed yet — a second prompt will redesign the UI.
