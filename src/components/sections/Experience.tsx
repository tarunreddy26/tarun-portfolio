// ─── Experience Section ───────────────────────────────────────────────────────
// Highlights founder/startup experience — positioned prominently to show
// entrepreneurial initiative alongside technical skills.
// Uses a timeline-style layout with emerald accent to draw the eye.

import FadeInSection from "@/components/ui/FadeInSection";
import SectionHeading from "@/components/ui/SectionHeading";
import SkillBadge from "@/components/ui/SkillBadge";

// Experience data — add new roles here as an object in the array
const EXPERIENCES = [
  {
    role: "Co-Founder",
    company: "EchoformAI",
    type: "Self-employed · Remote",
    period: "Oct 2025 – Present",
    duration: "6 months",
    current: true, // marks this as an active role (shows a live indicator)
    description:
      "Building Generative AI tools to transform RF (radio frequency) design workflows. EchoformAI turns a slow, manual antenna design process into a rapid, AI-powered workflow — generating optimized antenna designs in minutes, not months.",
    highlights: [
      "Leading product development and GenAI architecture for RF design automation",
      "Driving fundraising efforts and early-stage startup strategy",
      "Building workflows that reduce antenna design time from months to minutes",
    ],
    tags: ["Generative AI", "Fundraising", "Startup Leadership", "Product Development"],
    link: "", // add company website URL if available
  },
  {
    role: "Associate Founder",
    company: "Sentient Notes",
    type: "Self-employed",
    period: "Jan 2025 – Jul 2025",
    duration: "7 months",
    current: false,
    description:
      "Built an LLM-powered mood journaling app that uses RAG to provide companionship insights based on user journal entries. All data processing runs completely on-device for privacy, with a foundation model on AWS handling complex language understanding.",
    highlights: [
      "Architected a RAG pipeline for context-aware journaling insights from past entries",
      "Designed on-device data processing to ensure full user privacy",
      "Integrated AWS-hosted foundation model for nuanced emotional understanding",
    ],
    tags: ["LLM", "RAG", "AWS", "On-Device AI", "Early Stage Ventures"],
    link: "",
  },
];

export default function Experience() {
  return (
    <section id="experience" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <FadeInSection>
          <SectionHeading>Experience</SectionHeading>
        </FadeInSection>

        {/* Timeline container */}
        <div className="relative">
          {/* Vertical timeline line — only visible on md+ screens */}
          <div className="hidden md:block absolute left-[11px] top-2 bottom-2 w-0.5 bg-gray-200" />

          <div className="space-y-10">
            {EXPERIENCES.map((exp, index) => (
              <FadeInSection key={exp.company} delay={index * 0.15}>
                <div className="md:pl-10 relative">

                  {/* Timeline dot — sits on the vertical line */}
                  <div className="hidden md:flex absolute left-0 top-1.5 w-6 h-6 rounded-full items-center justify-center bg-white border-2 border-accent z-10">
                    {exp.current ? (
                      // Pulsing dot for current role — signals actively working here
                      <span className="w-2.5 h-2.5 rounded-full bg-accent animate-pulse" />
                    ) : (
                      <span className="w-2.5 h-2.5 rounded-full bg-accent opacity-40" />
                    )}
                  </div>

                  {/* Experience card */}
                  <div className="bg-base rounded-2xl border border-gray-100 p-6 hover:shadow-md transition-shadow duration-300">

                    {/* ── Card Header ── */}
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-4">
                      <div>
                        {/* Role title — large, bold, ink colored */}
                        <h3 className="text-2xl font-black text-ink tracking-tight">{exp.role}</h3>

                        {/* Company name — large emerald, stands out clearly */}
                        <p className="text-2xl font-black text-accent tracking-tight mt-0.5">
                          {exp.link ? (
                            <a
                              href={exp.link}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="hover:underline"
                            >
                              {exp.company} ↗
                            </a>
                          ) : (
                            exp.company
                          )}
                        </p>

                        {/* Employment type */}
                        <p className="text-sm text-gray-400 mt-0.5">{exp.type}</p>
                      </div>

                      {/* Date badge — right-aligned on desktop */}
                      <div className="flex flex-col items-start sm:items-end gap-1 flex-shrink-0">
                        <span className="text-sm font-medium text-gray-600">{exp.period}</span>
                        <span className="text-xs text-gray-400">{exp.duration}</span>
                        {/* "Current" badge for active roles */}
                        {exp.current && (
                          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-full">
                            <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
                            Current
                          </span>
                        )}
                      </div>
                    </div>

                    {/* ── Description ── */}
                    <p className="text-gray-600 leading-relaxed mb-4">{exp.description}</p>

                    {/* ── Key Highlights ── */}
                    <ul className="space-y-2 mb-5">
                      {exp.highlights.map((point) => (
                        <li key={point} className="flex items-start gap-2.5 text-sm text-gray-600">
                          {/* Emerald bullet */}
                          <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0" />
                          {point}
                        </li>
                      ))}
                    </ul>

                    {/* ── Tags ── */}
                    <div className="flex flex-wrap gap-2">
                      {exp.tags.map((tag) => (
                        <SkillBadge key={tag} label={tag} />
                      ))}
                    </div>
                  </div>
                </div>
              </FadeInSection>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
