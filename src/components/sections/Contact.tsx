// ─── Contact Section ──────────────────────────────────────────────────────────
// Minimal contact section — mailto link, GitHub, LinkedIn.
// No contact form (Tarun is job hunting, not freelancing — forms are for receiving
// client inquiries, not sending job applications).

import FadeInSection from "@/components/ui/FadeInSection";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import { FaGithub, FaLinkedin } from "react-icons/fa";

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-base">
      <div className="max-w-6xl mx-auto px-6">
        <FadeInSection>
          <SectionHeading>Get In Touch</SectionHeading>
        </FadeInSection>

        <FadeInSection delay={0.1}>
          <div className="max-w-xl">
            {/* Brief, direct pitch — tells the recruiter exactly what to do */}
            <p className="text-gray-600 leading-relaxed mb-8">
              I&apos;m actively looking for full-time roles in data engineering, machine
              learning, and business intelligence. If you&apos;re hiring or want to
              connect, feel free to reach out — I respond promptly.
            </p>

            {/* Primary action: email */}
            <div className="flex flex-wrap gap-4 items-center">
              <Button
                variant="primary"
                href="mailto:tarunreddy.alla1@gmail.com"
                external
              >
                Send an Email
              </Button>

              {/* Social links as icon buttons */}
              <div className="flex items-center gap-4">
                {/* LinkedIn */}
                <a
                  href="https://www.linkedin.com/in/tarun-reddy-alla-6a50a41a8"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-accent transition-colors"
                >
                  <FaLinkedin size={18} />
                  LinkedIn
                </a>

                {/* GitHub */}
                <a
                  href="https://github.com/tarunreddy26"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  className="flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-accent transition-colors"
                >
                  <FaGithub size={18} />
                  GitHub
                </a>
              </div>
            </div>
          </div>
        </FadeInSection>
      </div>
    </section>
  );
}
