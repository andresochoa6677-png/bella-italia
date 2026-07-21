import NextImage, { type ImageProps } from "next/image";
import { cn } from "@/lib/cn";

/**
 * Thin wrapper around `next/image` that:
 *  - makes `alt` required (accessibility),
 *  - sets sensible defaults (`loading="lazy"`, `placeholder="empty"`),
 *  - forwards a `className` for layout (width/height via aspect ratio).
 *
 * Use this instead of importing `next/image` directly so every image on the
 * site is accessible and consistently configured.
 */
export interface SmartImageProps
  extends Omit<ImageProps, "alt" | "placeholder"> {
  alt: string;
  /** When true, marks the image as eagerly loaded (above-the-fold hero). */
  priority?: boolean;
}

export function SmartImage({
  alt,
  className,
  priority = false,
  ...props
}: SmartImageProps) {
  return (
    <NextImage
      alt={alt}
      loading={priority ? undefined : "lazy"}
      placeholder="empty"
      className={cn("object-cover", className)}
      {...props}
    />
  );
}
