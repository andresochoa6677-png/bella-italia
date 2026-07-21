/**
 * Centralized builder for Unsplash image URLs.
 *
 * Using the `images.unsplash.com/photo-<id>` format lets us request optimized,
 * resized, compressed images directly from Unsplash's CDN. All image IDs used
 * across the site have been verified to return HTTP 200.
 *
 * Reference: https://unsplash.com/documentation#dynamically-resizable-images
 */

export interface UnsplashOptions {
  /** Target width in pixels. */
  w?: number;
  /** Target height in pixels. */
  h?: number;
  /** Quality 1–100 (lower = smaller file). */
  q?: number;
  /** `auto` lets the CDN pick format; `webp`/`jpg` forces a format. */
  fm?: "auto" | "webp" | "jpg";
  /** Crop behavior, e.g. `entropy`, `faces`, `edges`. */
  crop?: string;
  /** `fit=cover` is the Unsplash default. */
  fit?: "cover" | "crop" | "max" | "scale";
  /** Auto format + optimize. */
  auto?: "format" | "compress";
  /** DPR multiplier (1–3). */
  dpr?: 1 | 2 | 3;
}

/** The stable photo ID portion of an Unsplash URL, e.g. `1565299624946-b28f40a0ae38`. */
export type UnsplashId = string;

/**
 * Build a fully-qualified Unsplash CDN URL for a given photo ID + options.
 */
export function unsplash(id: UnsplashId, options: UnsplashOptions = {}): string {
  const params = new URLSearchParams();
  const {
    w,
    h,
    q = 70,
    fm = "auto",
    crop,
    fit,
    auto = "format",
    dpr,
  } = options;

  if (auto) params.set("auto", auto);
  if (w) params.set("w", String(w));
  if (h) params.set("h", String(h));
  if (q) params.set("q", String(q));
  if (fm) params.set("fm", fm);
  if (crop) params.set("crop", crop);
  if (fit) params.set("fit", fit);
  if (dpr) params.set("dpr", String(dpr));

  return `https://images.unsplash.com/photo-${id}?${params.toString()}`;
}

/**
 * Build a `srcset` of common widths for responsive `next/image` usage.
 * Useful when an explicit `sizes` attribute isn't enough.
 */
export function unsplashSrcSet(
  id: UnsplashId,
  widths: number[],
  options: Omit<UnsplashOptions, "w"> = {},
): string {
  return widths
    .map((w) => `${unsplash(id, { ...options, w })} ${w}w`)
    .join(", ");
}
