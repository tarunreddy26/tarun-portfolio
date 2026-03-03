// ─── Project Card Component ───────────────────────────────────────────────────
// Displays a single project in the card grid on the home page.
// Uses the case-study format: Problem → Solution → Outcome.
// This format works well for recruiters because it shows business impact,
// not just a list of technologies.

import Link from "next/link";
import Image from "next/image";
import SkillBadge from "@/components/ui/SkillBadge";
import type { ProjectSummary } from "@/types/project";

interface ProjectCardProps {
  project: ProjectSummary;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    // Card container — white background, subtle shadow, rounded corners, hover lift effect
    <article className="group bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-all duration-300 flex flex-col">

      {/* ── Cover Image ── */}
      {/* Wrap in a link so clicking the image also navigates to the detail page */}
      <Link href={`/projects/${project.slug}`} className="block overflow-hidden">
        <div className="relative h-48 bg-gray-100">
          <Image
            src={project.coverImage}
            alt={`${project.title} project screenshot`}
            fill                    // Fills the parent div
            sizes="(max-width: 768px) 100vw, 50vw" // Tells browser which size to download
            className="object-cover group-hover:scale-105 transition-transform duration-500"
          />
        </div>
      </Link>

      {/* ── Card Body ── */}
      <div className="p-6 flex flex-col flex-1">

        {/* Project title */}
        <Link href={`/projects/${project.slug}`}>
          <h3 className="text-xl font-bold text-ink mb-3 hover:text-accent transition-colors leading-snug">
            {project.title}
          </h3>
        </Link>

        {/* Case study: Problem / Solution / Outcome */}
        {/* Each labeled with a small accent-colored category tag */}
        <div className="space-y-3 mb-4 flex-1">
          <CaseStudyRow label="Problem" text={project.problem} />
          <CaseStudyRow label="Solution" text={project.solution} />
          <CaseStudyRow label="Outcome" text={project.outcome} />
        </div>

        {/* Tech stack tags */}
        <div className="flex flex-wrap gap-2 mb-5">
          {project.tags.map((tag) => (
            <SkillBadge key={tag} label={tag} />
          ))}
        </div>

        {/* Footer: link to full case study */}
        <div className="flex items-center gap-4 pt-4 border-t border-gray-100">
          <Link
            href={`/projects/${project.slug}`}
            className="text-sm font-semibold text-accent hover:text-emerald-600 transition-colors"
          >
            View Case Study →
          </Link>

          {/* GitHub link — only shown if the repo is public */}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-gray-500 hover:text-ink transition-colors"
            >
              GitHub ↗
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

// ── Helper: Case Study Row ──
// Renders a single labeled row (Problem / Solution / Outcome) inside a card.
// Kept as a private sub-component because it's only used in this file.
function CaseStudyRow({ label, text }: { label: string; text: string }) {
  return (
    <div>
      {/* Label in emerald — draws the eye to the structure */}
      <span className="text-xs font-semibold text-accent uppercase tracking-wider">
        {label}
      </span>
      {/* Truncate long text to 2 lines to keep cards uniform height */}
      <p className="text-sm text-gray-600 mt-0.5 line-clamp-2">{text}</p>
    </div>
  );
}
