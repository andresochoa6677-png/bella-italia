import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/**
 * Centered, max-width content wrapper used by every section.
 *
 * Centralizes horizontal padding and the content max-width so spacing is
 * consistent and adjustable in one place.
 */
export interface ContainerProps {
  children: ReactNode;
  className?: string;
  /** Element/tag to render. Defaults to `div`. */
  as?: "div" | "section" | "header" | "footer" | "main" | "article";
}

export function Container({
  children,
  className,
  as: Tag = "div",
}: ContainerProps) {
  return (
    <Tag
      className={cn(
        "mx-auto w-full max-w-[var(--container-content)] px-6 sm:px-8 lg:px-12",
        className,
      )}
    >
      {children}
    </Tag>
  );
}
