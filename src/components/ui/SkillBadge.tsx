// ─── Skill Badge Component ────────────────────────────────────────────────────
// A small pill/chip that displays a single skill or technology name.
// Used in the Skills section (grouped by category) and on ProjectCards (tech tags).
// Two visual variants: default (subtle gray) and accent (emerald tint for highlights).

interface SkillBadgeProps {
  label: string;
  variant?: "default" | "accent"; // accent variant draws attention to featured skills
}

export default function SkillBadge({ label, variant = "default" }: SkillBadgeProps) {
  // Default: subtle gray chip — unobtrusive, good for listing many skills
  // Accent: light emerald tint — draws the eye, good for featured/primary skills
  const variantClasses =
    variant === "accent"
      ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
      : "bg-gray-100 text-gray-700 border border-gray-200";

  return (
    <span
      className={`inline-block px-3 py-1 text-xs font-medium rounded-full ${variantClasses}`}
    >
      {label}
    </span>
  );
}
