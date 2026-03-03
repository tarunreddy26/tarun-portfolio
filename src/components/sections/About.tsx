// ─── About Section ────────────────────────────────────────────────────────────
// A concise bio focused on what matters to recruiters:
// who Tarun is, his education, and his availability/work authorization.
// Wrapped in FadeInSection for scroll-triggered animation.

import FadeInSection from "@/components/ui/FadeInSection";
import SectionHeading from "@/components/ui/SectionHeading";

// Education data — structured so it's easy to add new entries later
const EDUCATION = [
  {
    degree: "Master of Science — Management Information Systems (STEM)",
    school: "Northern Arizona University",
    location: "Flagstaff, AZ",
    grade: "GPA: 3.7 / 4.0",
    year: "May 2026",
  },
  {
    degree: "Bachelor of Technology — Computer Science",
    school: "Narasaraopet Engineering College",
    location: "Guntur, AP, India",
    grade: "CGPA: 8.63 / 10",
    year: "2023",
  },
];

export default function About() {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <FadeInSection>
          <SectionHeading>About Me</SectionHeading>
        </FadeInSection>

        {/* Two-column layout on desktop: bio text left, details right */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">

          {/* ── Left: Bio Text ── */}
          <FadeInSection delay={0.1}>
            <div className="space-y-4 text-gray-600 leading-relaxed">
              <p>
                I&apos;m a data engineer and AI/ML specialist finishing my Master&apos;s
                in Management Information Systems at Northern Arizona University.
                My work sits at the intersection of data infrastructure and
                applied machine learning — building systems that turn raw data
                into reliable, business-ready insights.
              </p>
              <p>
                I&apos;ve built production-grade pipelines on Google Cloud Platform,
                deployed RAG-powered AI assistants, developed credit risk models
                with 92% accuracy, and architected supply chain forecasting
                systems that projected $200k in cost savings. I care about
                building things that work at scale and that non-technical
                stakeholders can actually use.
              </p>
              <p>
                I&apos;m actively seeking full-time roles in data engineering,
                machine learning, or business intelligence, and am open to
                positions with H-1B sponsorship.
              </p>
            </div>
          </FadeInSection>

          {/* ── Right: Education + Availability ── */}
          <FadeInSection delay={0.2}>
            <div className="space-y-6">

              {/* Education blocks */}
              <div>
                <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-widest mb-4">
                  Education
                </h3>
                <div className="space-y-4">
                  {EDUCATION.map((edu) => (
                    <div
                      key={edu.degree}
                      className="pl-4 border-l-2 border-accent"
                    >
                      <p className="font-semibold text-ink text-sm">{edu.degree}</p>
                      <p className="text-sm text-gray-500">
                        {edu.school} · {edu.location}
                      </p>
                      <p className="text-sm text-gray-400">
                        {edu.grade} · {edu.year}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Work authorization / availability callout box */}
              {/* This is important for recruiters to see immediately */}
              <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-5">
                <h3 className="text-sm font-semibold text-emerald-700 uppercase tracking-widest mb-3">
                  Work Authorization
                </h3>
                <ul className="space-y-2 text-sm text-emerald-800">
                  <li className="flex items-start gap-2">
                    <span className="mt-1 w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0" />
                    F-1 OPT eligible — authorized to work from May 2026
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1 w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0" />
                    36-month STEM OPT extension (12mo + 24mo)
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1 w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0" />
                    Seeking H-1B sponsorship for long-term employment
                  </li>
                </ul>
              </div>

            </div>
          </FadeInSection>
        </div>
      </div>
    </section>
  );
}
