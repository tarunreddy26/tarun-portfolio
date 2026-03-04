// ─── Home Page ────────────────────────────────────────────────────────────────
// Assembles all sections in order. Each section has an `id` attribute that
// matches the anchor links in the Navbar (e.g. href="#about" → id="about").
// This is a Server Component — no "use client" needed at the page level.

import Hero from "@/components/sections/Hero";
import Experience from "@/components/sections/Experience";
import About from "@/components/sections/About";
import Skills from "@/components/sections/Skills";
import Projects from "@/components/sections/Projects";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      {/* Hero — always first, no section ID needed (it's the top of the page) */}
      <Hero />

      {/* Experience — shown early so recruiters see founder roles immediately */}
      <Experience />

      {/* About — bio, education, work authorization */}
      <About />

      {/* Skills — grouped tech stack badges */}
      <Skills />

      {/* Projects — 2-column card grid with case studies */}
      <Projects />

      {/* Contact — email CTA, GitHub, LinkedIn */}
      <Contact />
    </>
  );
}
