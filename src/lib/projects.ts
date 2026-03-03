// ─── Project Data Layer ───────────────────────────────────────────────────────
// This file reads Markdown files from content/projects/ at build time (SSG).
// It uses gray-matter to parse YAML frontmatter and remark to convert the
// Markdown body into an HTML string for rendering on project detail pages.
//
// All functions here run ONLY at build time — they never execute in the browser.
// This keeps the bundle lightweight: gray-matter and remark are not shipped to the client.

import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { remark } from "remark";
import remarkGfm from "remark-gfm";
import remarkHtml from "remark-html";
import type { Project, ProjectFrontmatter, ProjectSummary } from "@/types/project";

// Absolute path to the directory containing all project Markdown files
const PROJECTS_DIR = path.join(process.cwd(), "content/projects");

// ─── Helper: Get all project slugs ───────────────────────────────────────────
// Reads all .md filenames and strips the extension to get the slugs.
// Used by generateStaticParams() in the [slug] page to tell Next.js
// which project detail pages to pre-render at build time.
export function getAllProjectSlugs(): string[] {
  const filenames = fs.readdirSync(PROJECTS_DIR);
  return filenames
    .filter((name) => name.endsWith(".md"))
    .map((name) => name.replace(/\.md$/, ""));
}

// ─── Helper: Get a single project by slug (with full HTML body) ───────────────
// Reads the .md file, parses frontmatter, converts Markdown body to HTML.
// Used on the /projects/[slug] detail page.
export async function getProjectBySlug(slug: string): Promise<Project> {
  const filePath = path.join(PROJECTS_DIR, `${slug}.md`);
  const fileContents = fs.readFileSync(filePath, "utf8");

  // gray-matter splits the file into:
  //   data — the YAML frontmatter as a JS object
  //   content — the Markdown body text below the frontmatter block
  const { data, content } = matter(fileContents);

  // Convert the Markdown body to an HTML string using remark.
  // remark-gfm adds GitHub Flavored Markdown support (tables, strikethrough, etc.)
  // remark-html converts the AST to an HTML string.
  // sanitize: false is safe here because WE control the content — it's not user input.
  const processedContent = await remark()
    .use(remarkGfm)
    .use(remarkHtml, { sanitize: false })
    .process(content);

  const contentHtml = processedContent.toString();

  return {
    ...(data as ProjectFrontmatter),
    contentHtml,
  };
}

// ─── Helper: Get all projects as summaries (no HTML body) ────────────────────
// Returns all 4 projects sorted by date descending (newest first).
// Used on the home page Projects section — cards don't need the full HTML body,
// so we omit it to keep the home page payload small.
export function getAllProjectSummaries(): ProjectSummary[] {
  const slugs = getAllProjectSlugs();

  const projects = slugs.map((slug) => {
    const filePath = path.join(PROJECTS_DIR, `${slug}.md`);
    const fileContents = fs.readFileSync(filePath, "utf8");
    const { data } = matter(fileContents);

    // Return only the frontmatter — no contentHtml needed for the card view
    return data as ProjectSummary;
  });

  // Sort by date descending so the most recent projects appear first
  return projects.sort((a, b) => (a.date < b.date ? 1 : -1));
}
