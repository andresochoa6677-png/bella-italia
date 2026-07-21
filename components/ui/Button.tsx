import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/**
 * Polymorphic Button.
 *
 * Renders as a `next/link` when `href` is provided, otherwise a `<button>`.
 * Three visual variants plus an optional icon slot. Sized for tap targets.
 */
export type ButtonVariant = "primary" | "secondary" | "outline" | "ghost";
export type ButtonSize = "sm" | "md" | "lg";

export interface ButtonBaseProps {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  /** Leading icon. */
  leftIcon?: ReactNode;
  /** Trailing icon. */
  rightIcon?: ReactNode;
  /** Stretch to container width. */
  fullWidth?: boolean;
}

export interface ButtonAsLink extends ButtonBaseProps {
  href: string;
  /** Open in new tab (for external links). */
  external?: boolean;
  /** Click handler (forwarded to the underlying link element). */
  onClick?: React.MouseEventHandler<HTMLAnchorElement>;
}

export interface ButtonAsButton
  extends ButtonBaseProps,
    Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children"> {
  href?: undefined;
}

export type ButtonProps = ButtonAsLink | ButtonAsButton;

const base =
  "group/btn relative inline-flex items-center justify-center gap-2 rounded-full font-medium tracking-wide " +
  "transition-all duration-300 ease-out will-change-transform " +
  "focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-60 " +
  "disabled:hover:translate-y-0 disabled:hover:shadow-none";

const variants: Record<ButtonVariant, string> = {
  primary:
    "shine bg-terracotta text-accent-foreground shadow-[var(--shadow-soft)] hover:bg-terracotta-deep hover:-translate-y-0.5 hover:shadow-[var(--shadow-card)] focus-visible:outline-terracotta",
  secondary:
    "shine bg-olive text-cream shadow-[var(--shadow-soft)] hover:bg-olive-deep hover:-translate-y-0.5 hover:shadow-[var(--shadow-card)] focus-visible:outline-olive",
  outline:
    "border border-sand-strong bg-transparent text-foreground hover:border-terracotta hover:bg-cream hover:-translate-y-0.5 hover:shadow-[var(--shadow-soft)] focus-visible:outline-terracotta",
  ghost:
    "bg-transparent text-foreground hover:bg-cream hover:-translate-y-0.5 focus-visible:outline-terracotta",
};

const sizes: Record<ButtonSize, string> = {
  sm: "h-9 px-5 text-xs uppercase tracking-[0.18em]",
  md: "h-12 px-7 text-sm uppercase tracking-[0.18em]",
  lg: "h-14 px-9 text-sm uppercase tracking-[0.2em]",
};

export function Button(props: ButtonProps) {
  const {
    children,
    variant = "primary",
    size = "md",
    className,
    leftIcon,
    rightIcon,
    fullWidth,
  } = props;

  const classes = cn(
    base,
    variants[variant],
    sizes[size],
    fullWidth && "w-full",
    className,
  );

  const inner = (
    <>
      {leftIcon && (
        <span className="shrink-0 transition-transform duration-300 group-hover/btn:-translate-x-0.5" aria-hidden="true">
          {leftIcon}
        </span>
      )}
      <span>{children}</span>
      {rightIcon && (
        <span className="shrink-0 transition-transform duration-300 group-hover/btn:translate-x-1" aria-hidden="true">
          {rightIcon}
        </span>
      )}
    </>
  );

  if (props.href !== undefined) {
    const { href, external, onClick } = props as ButtonAsLink;
    if (external) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={classes}
          onClick={onClick}
        >
          {inner}
        </a>
      );
    }
    return (
      <Link href={href} className={classes} onClick={onClick}>
        {inner}
      </Link>
    );
  }

  // Strip custom props so only valid DOM attributes reach the <button>.
  const {
    variant: _variant,
    size: _size,
    fullWidth: _fullWidth,
    leftIcon: _leftIcon,
    rightIcon: _rightIcon,
    href: _href,
    ...buttonProps
  } = props as ButtonAsButton & {
    variant?: unknown;
    size?: unknown;
    fullWidth?: unknown;
    leftIcon?: unknown;
    rightIcon?: unknown;
    href?: unknown;
  };
  return (
    <button className={classes} {...buttonProps}>
      {inner}
    </button>
  );
}
