import { cn } from "@/lib/cn";

/**
 * Ornament — an elegant editorial divider: a fine rule with a small diamond
 * glyph at its center. Used between blocks to add quiet luxury and rhythm.
 *
 * Variants:
 *  - "line":  a centered diamond with rules on both sides (default)
 *  - "short": just the diamond glyph
 */
export interface OrnamentProps {
  variant?: "line" | "short";
  className?: string;
  /** Override the glyph color (defaults to a soft sand). */
  tone?: "sand" | "gold" | "terracotta" | "cream";
}

const toneClasses: Record<NonNullable<OrnamentProps["tone"]>, string> = {
  sand: "text-sand-strong",
  gold: "text-gold",
  terracotta: "text-terracotta",
  cream: "text-cream/50",
};

export function Ornament({
  variant = "line",
  className,
  tone = "sand",
}: OrnamentProps) {
  if (variant === "short") {
    return (
      <span
        className={cn("inline-flex items-center justify-center", toneClasses[tone], className)}
        aria-hidden="true"
      >
        <span className="ornament__glyph" />
      </span>
    );
  }

  return (
    <span
      className={cn("ornament my-2", toneClasses[tone], className)}
      aria-hidden="true"
    >
      <span className="ornament__glyph" />
    </span>
  );
}
