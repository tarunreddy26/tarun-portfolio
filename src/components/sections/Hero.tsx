"use client"; // Framer Motion entrance animations require client-side JS

import { motion } from "framer-motion";
import Button from "@/components/ui/Button";

// ─── Hero Section ─────────────────────────────────────────────────────────────
// The first thing recruiters see. Must answer three questions instantly:
// 1. Who is this person?
// 2. What do they do?
// 3. What should I do next?
//
// Each element animates in sequentially using a staggered delay.
// Inline transitions are used instead of shared Variants to avoid TypeScript
// complexity with Framer Motion's strict Easing type constraints.

// Helper that returns a shared fade-up transition object for a given delay.
// Each element starts invisible and 20px below its final position, then rises in.
function fadeUpTransition(delay: number) {
  return {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, delay, ease: [0.25, 0.1, 0.25, 1] as const },
  };
}

export default function Hero() {
  return (
    // Full viewport height section — centers content vertically
    // pt-16 offsets the fixed navbar height so content isn't hidden under it
    <section className="min-h-screen flex items-center justify-center pt-16 bg-base">
      <div className="max-w-6xl mx-auto px-6 py-20">

        {/* ── Text Content ── */}
        <div className="max-w-3xl">

          {/* Availability badge — immediately signals recruiter-relevant info */}
          <motion.div {...fadeUpTransition(0)} className="mb-6">
            <span className="inline-flex items-center gap-2 text-sm font-medium text-emerald-700 bg-emerald-50 border border-emerald-200 px-4 py-1.5 rounded-full">
              {/* Pulsing green dot — signals "active/available" like an online indicator */}
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              Available for full-time roles · May 2026
            </span>
          </motion.div>

          {/* Main heading — large, bold name */}
          <motion.h1
            {...fadeUpTransition(0.1)}
            className="text-5xl sm:text-6xl lg:text-7xl font-black text-ink leading-[1.05] tracking-tight mb-6"
          >
            Tarun Reddy Alla
          </motion.h1>

          {/* Role / tagline — tells recruiters exactly what he does */}
          <motion.p
            {...fadeUpTransition(0.2)}
            className="text-xl sm:text-2xl font-medium text-gray-500 mb-4"
          >
            Data Engineer & AI/ML Specialist
          </motion.p>

          {/* One-liner value proposition — answers "why should I care?" */}
          <motion.p
            {...fadeUpTransition(0.3)}
            className="text-base sm:text-lg text-gray-600 max-w-xl leading-relaxed mb-10"
          >
            MS MIS graduate from Northern Arizona University, specializing in
            building end-to-end data pipelines, AI-powered analytics systems, and
            machine learning solutions that drive measurable business outcomes.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div {...fadeUpTransition(0.4)} className="flex flex-wrap gap-4">
            {/* Primary CTA — scrolls to the projects section */}
            <Button variant="primary" href="#projects">
              View My Work
            </Button>

            {/* Secondary CTA — downloads the resume PDF */}
            <Button
              variant="secondary"
              href="/resume/tarun-reddy-alla-resume.pdf"
              download
            >
              Download Resume
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
