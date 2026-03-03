// ─── Project Detail Page ──────────────────────────────────────────────────────
// Dynamically renders a full case study for each project.
// Uses Next.js Static Site Generation (SSG) — all 4 pages are pre-built at
// build time from the Markdown files in content/projects/.
//
// generateStaticParams: tells Next.js which slugs to pre-render
// generateMetadata: generates per-project Open Graph tags for LinkedIn sharing
// The page body: renders the Markdown content as HTML

import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import type { Metadata } from "next";

import { getAllProjectSlugs, getProjectBySlug } from "@/lib/projects";
import { buildMetadata } from "@/lib/metadata";
import SkillBadge from "@/components/ui/SkillBadge";
import Button from "@/components/ui/Button";

// ── generateStaticParams ──
// This function tells Next.js which pages to build at build time.
// It returns an array of { slug } objects — one per Markdown file.
// Without this, Next.js wouldn't know which project detail pages to create.
export async function generateStaticParams() {
  const slugs = getAllProjectSlugs();
  return slugs.map((slug) => ({ slug }));
}

// ── generateMetadata ──
// Returns per-project Open Graph metadata so each project detail page
// looks correct when shared on LinkedIn, Slack, or iMessage.
export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const project = await getProjectBySlug(params.slug);
  if (!project) return {};

  return buildMetadata({
    title: `${project.title} — Tarun Reddy Alla`,
    description: project.summary,
    path: `/projects/${project.slug}`,
    image: project.coverImage,
  });
}

// ── Page Component ──
export default async function ProjectDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  // Fetch the full project data (including rendered HTML body) by slug
  const project = await getProjectBySlug(params.slug).catch(() => null);

  // If the slug doesn't match any Markdown file, show a 404 page
  if (!project) notFound();

  return (
    <div className="bg-base min-h-screen">

      {/* ── Hero Image ── */}
      <div className="relative h-64 md:h-96 bg-gray-200 overflow-hidden">
        <Image
          src={project.coverImage}
          alt={`${project.title} cover image`}
          fill
          sizes="100vw"
          className="object-cover"
          priority // Hero image — load it immediately, don't lazy load
        />
        {/* Dark gradient overlay — makes the back button readable on any image */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 to-black/60" />

        {/* Back link — overlaid on the hero image */}
        <div className="absolute top-6 left-6">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 text-sm font-medium text-white/90 hover:text-white transition-colors"
          >
            ← Back to Projects
          </Link>
        </div>
      </div>

      {/* ── Content Container ── */}
      <div className="max-w-3xl mx-auto px-6 py-12">

        {/* Project title */}
        <h1 className="text-3xl md:text-4xl font-black text-ink tracking-tight mb-4">
          {project.title}
        </h1>

        {/* Date */}
        <p className="text-sm text-gray-400 mb-6">{project.date}</p>

        {/* Tech stack tags */}
        <div className="flex flex-wrap gap-2 mb-8">
          {project.tags.map((tag) => (
            <SkillBadge key={tag} label={tag} />
          ))}
        </div>

        {/* ── Case Study Summary Cards ── */}
        {/* The 3-part case study format shown prominently before the full body */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
          <CaseStudyCard label="Problem" text={project.problem} />
          <CaseStudyCard label="Solution" text={project.solution} />
          <CaseStudyCard label="Outcome" text={project.outcome} />
        </div>

        {/* ── Full Markdown Body ── */}
        {/* prose-custom is defined in globals.css for consistent Markdown styling */}
        {/* dangerouslySetInnerHTML is safe here — content comes from OUR Markdown files, not user input */}
        <div
          className="prose-custom"
          dangerouslySetInnerHTML={{ __html: project.contentHtml }}
        />

        {/* ── Action Links ── */}
        <div className="mt-12 pt-8 border-t border-gray-200 flex flex-wrap gap-4">
          {/* Link to GitHub if repo is public */}
          {project.githubUrl && (
            <Button variant="primary" href={project.githubUrl} external>
              View on GitHub ↗
            </Button>
          )}

          {/* Link to live demo if available */}
          {project.demoUrl && (
            <Button variant="secondary" href={project.demoUrl} external>
              Live Demo ↗
            </Button>
          )}

          {/* Always show a back button */}
          <Button variant="ghost" href="/#projects">
            ← All Projects
          </Button>
        </div>
      </div>
    </div>
  );
}

// ── Helper: Case Study Card ──
// Renders one of the three summary cards (Problem / Solution / Outcome).
// Kept as a private sub-component — only used on this page.
function CaseStudyCard({ label, text }: { label: string; text: string }) {
  return (
    <div className="bg-white rounded-xl border border-gray-100 p-4 shadow-sm">
      {/* Label in emerald accent color */}
      <p className="text-xs font-semibold text-accent uppercase tracking-wider mb-2">
        {label}
      </p>
      <p className="text-sm text-gray-600 leading-relaxed">{text}</p>
    </div>
  );
}
