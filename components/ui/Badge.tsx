import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/**
 * Small pill badge used for menu dietary markers, dish tags, etc.
 * Refined editorial treatment with soft sand tone + fine border.
 */
export interface BadgeProps {
  children: ReactNode;
  variant?: "default" | "accent" | "outline" | "gold";
  className?: string;
}

const variants = {
  default: "bg-cream/70 text-taupe border border-sand",
  accent: "bg-terracotta/10 text-terracotta-deep border border-terracotta/25",
  outline: "border border-sand-strong text-foreground",
  gold: "bg-gold/10 text-gold border border-gold/25",
};

export function Badge({
  children,
  variant = "default",
  className,
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-1 text-[0.62rem] font-semibold uppercase tracking-[0.18em]",
        variants[variant],
        className,
      )}
    >
      {children}
    </span>
  );
}
