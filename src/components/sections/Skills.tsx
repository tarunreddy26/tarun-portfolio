// ─── Skills Section ───────────────────────────────────────────────────────────
// Displays tech skills grouped by category as pill badges.
// Grouped layout makes it easy for recruiters to quickly scan for specific skills
// without reading a wall of text.

import FadeInSection from "@/components/ui/FadeInSection";
import SectionHeading from "@/components/ui/SectionHeading";
import SkillBadge from "@/components/ui/SkillBadge";

// Skill categories and their associated tools
// Update this list as skills grow — each category renders its own labeled row
const SKILL_GROUPS = [
  {
    category: "Programming",
    skills: ["Python", "SQL", "R", "Pandas", "NumPy", "Scikit-learn"],
  },
  {
    category: "Cloud & Data",
    skills: ["Google Cloud Platform", "BigQuery", "ETL Pipelines", "Docker", "Snowflake", "Hive"],
  },
  {
    category: "AI & Machine Learning",
    skills: ["LangChain", "OpenAI API", "RAG", "Predictive Modeling", "Prophet", "LLMs"],
  },
  {
    category: "Visualization",
    skills: ["Power BI", "Tableau", "Matplotlib", "Seaborn", "DAX"],
  },
  {
    category: "Business & Strategy",
    skills: ["Agile/Scrum", "Supply Chain Optimization", "Risk Mitigation", "Financial Modeling"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 bg-base">
      <div className="max-w-6xl mx-auto px-6">
        <FadeInSection>
          <SectionHeading>Skills</SectionHeading>
        </FadeInSection>

        {/* Each skill group is staggered in with a slight delay for a cascading effect */}
        <div className="space-y-8">
          {SKILL_GROUPS.map((group, index) => (
            <FadeInSection key={group.category} delay={index * 0.08}>
              <div className="flex flex-col sm:flex-row sm:items-start gap-4">

                {/* Category label — fixed width on desktop so badges line up */}
                <div className="sm:w-48 flex-shrink-0">
                  <span className="text-sm font-semibold text-gray-400 uppercase tracking-widest">
                    {group.category}
                  </span>
                </div>

                {/* Skill badges — wrap naturally for any screen width */}
                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <SkillBadge key={skill} label={skill} />
                  ))}
                </div>
              </div>
            </FadeInSection>
          ))}
        </div>
      </div>
    </section>
  );
}
