// ─── Reusable Button Component ───────────────────────────────────────────────
// Three variants: primary (emerald filled), secondary (outlined), ghost (text only).
// Accepts both `href` (renders an <a> tag) and `onClick` (renders a <button>).

import Link from "next/link";

type ButtonVariant = "primary" | "secondary" | "ghost";

interface ButtonProps {
  variant?: ButtonVariant;
  href?: string;            // If provided, renders as a link (<a> or Next.js <Link>)
  onClick?: () => void;     // If no href, renders as a <button>
  children: React.ReactNode;
  className?: string;       // Optional extra classes for one-off adjustments
  external?: boolean;       // If true, opens in new tab (for external URLs)
  download?: boolean;       // If true, triggers a file download (for resume)
}

// Tailwind class sets for each variant
const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  // Emerald filled button — used for primary CTAs (e.g. "View My Work")
  primary:
    "bg-accent text-white hover:bg-emerald-600 shadow-sm hover:shadow-md",
  // Outlined button — used for secondary CTAs (e.g. "Download Resume")
  secondary:
    "border border-accent text-accent hover:bg-accent hover:text-white",
  // Text-only button — used for subtle actions (e.g. "View Case Study" links)
  ghost:
    "text-accent hover:text-emerald-600 underline underline-offset-4",
};

// Base classes shared across all variants
const BASE_CLASSES =
  "inline-flex items-center justify-center gap-2 font-medium text-sm transition-all duration-200 rounded-lg px-5 py-2.5 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2";

export default function Button({
  variant = "primary",
  href,
  onClick,
  children,
  className = "",
  external = false,
  download = false,
}: ButtonProps) {
  const classes = `${BASE_CLASSES} ${VARIANT_CLASSES[variant]} ${className}`;

  // If `href` is provided, render a link. Otherwise render a button.
  if (href) {
    // External links (outside the site) use a plain <a> tag
    if (external || download) {
      return (
        <a
          href={href}
          target={external ? "_blank" : undefined}
          rel={external ? "noopener noreferrer" : undefined}
          download={download}
          className={classes}
        >
          {children}
        </a>
      );
    }
    // Internal navigation uses Next.js Link for client-side routing
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button onClick={onClick} className={classes}>
      {children}
    </button>
  );
}
