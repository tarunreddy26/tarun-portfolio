// ─── Projects Section ─────────────────────────────────────────────────────────
// Renders the 4 project cards in a 2-column responsive grid.
// Project data is read from Markdown files at build time (Server Component — no JS shipped).
// Each card links to a full case study detail page.

import FadeInSection from "@/components/ui/FadeInSection";
import SectionHeading from "@/components/ui/SectionHeading";
import ProjectCard from "@/components/ui/ProjectCard";
import { getAllProjectSummaries } from "@/lib/projects";

// This is a React Server Component — it runs at build time on the server.
// getAllProjectSummaries() reads files from disk, which is only possible server-side.
export default function Projects() {
  // Read all project data from Markdown files at build time
  const projects = getAllProjectSummaries();

  return (
    <section id="projects" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <FadeInSection>
          <SectionHeading>Projects</SectionHeading>
        </FadeInSection>

        {/* 2-column grid on desktop, 1-column on mobile */}
        {/* gap-8 gives enough breathing room between cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            // Stagger each card's animation by 0.1s for a cascading reveal effect
            <FadeInSection key={project.slug} delay={index * 0.1}>
              <ProjectCard project={project} />
            </FadeInSection>
          ))}
        </div>
      </div>
    </section>
  );
}
