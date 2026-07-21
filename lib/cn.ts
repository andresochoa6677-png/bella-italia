/**
 * Tiny className combiner.
 *
 * Filters falsy values and joins with spaces. Intentionally dependency-free —
 * avoids pulling in `clsx`/`tailwind-merge` for a project of this size, while
 * keeping the same call-site ergonomics.
 */
export type ClassValue = string | number | false | null | undefined;

export function cn(...inputs: ClassValue[]): string {
  return inputs.filter(Boolean).join(" ");
}
