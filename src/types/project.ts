// ─── Project TypeScript Interfaces ───────────────────────────────────────────
// These types define the shape of all project data throughout the app.
// They map directly to the YAML frontmatter in content/projects/*.md files.

// Full frontmatter schema — every field that can appear in a .md file's front matter
export interface ProjectFrontmatter {
  title: string;       // Display name of the project
  slug: string;        // URL path segment — must match the filename (e.g. "genai-bi-assistant")
  summary: string;     // One paragraph description shown on card and OG meta description
  coverImage: string;  // Absolute path to WebP image in /public/images/projects/
  tags: string[];      // Tech stack pills shown on card and detail page
  date: string;        // Display date (e.g. "2025-08")
  featured: boolean;   // Reserved for future homepage highlight/filter functionality
  problem: string;     // The challenge — first part of the case study format on the card
  solution: string;    // What was built and how — second part of the case study
  outcome: string;     // Measurable results — third part of the case study
  githubUrl: string;   // GitHub repo link (empty string "" if private or not applicable)
  demoUrl: string;     // Live demo URL (empty string "" if none)
}

// Full project object — includes the rendered HTML body from the Markdown file
export interface Project extends ProjectFrontmatter {
  contentHtml: string; // Rendered HTML string generated from the Markdown body via remark
}

// Lightweight version used on ProjectCards — omits the heavy HTML body
// This keeps the home page bundle smaller since cards don't need the full case study
export type ProjectSummary = Omit<Project, "contentHtml">;
