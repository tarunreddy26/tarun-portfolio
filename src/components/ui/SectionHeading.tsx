// ─── Section Heading Component ───────────────────────────────────────────────
// A consistent heading style used at the top of every section (About, Skills,
// Projects, Contact). Features a short emerald underline accent beneath the text
// to tie the section headings to the site's brand color.

interface SectionHeadingProps {
  children: React.ReactNode;
  className?: string; // Optional extra classes (e.g. for centering overrides)
}

export default function SectionHeading({ children, className = "" }: SectionHeadingProps) {
  return (
    // Wrapper div — positions the heading and its accent line together
    <div className={`mb-12 ${className}`}>
      {/* Main heading text */}
      <h2 className="text-3xl font-bold text-ink tracking-tight">{children}</h2>

      {/* Short emerald underline — 48px wide, 3px tall, rounded ends */}
      {/* This is a purely decorative accent that anchors the section visually */}
      <div className="mt-3 h-1 w-12 bg-accent rounded-full" />
    </div>
  );
}
