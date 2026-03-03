// ─── Footer ───────────────────────────────────────────────────────────────────
// Contains social links (GitHub, LinkedIn), email contact, and copyright.
// Kept minimal — the focus is on driving recruiter action, not footer bloat.

import { FaGithub, FaLinkedin } from "react-icons/fa";
import { MdEmail } from "react-icons/md";

// Social/contact links — update LinkedIn URL once your profile URL is confirmed
const LINKS = [
  {
    label: "GitHub",
    href: "https://github.com/tarunreddy26",
    icon: FaGithub,
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/in/tarunreddyalla", // Update if your URL differs
    icon: FaLinkedin,
  },
  {
    label: "Email",
    href: "mailto:tarunreddy.alla1@gmail.com",
    icon: MdEmail,
  },
];

export default function Footer() {
  return (
    <footer className="bg-base border-t border-gray-200 py-10">
      <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">

        {/* Copyright notice */}
        <p className="text-sm text-gray-500">
          © {new Date().getFullYear()} Tarun Reddy Alla. All rights reserved.
        </p>

        {/* Social icon links */}
        <div className="flex items-center gap-5">
          {LINKS.map(({ label, href, icon: Icon }) => (
            <a
              key={label}
              href={href}
              target={label !== "Email" ? "_blank" : undefined}
              rel={label !== "Email" ? "noopener noreferrer" : undefined}
              aria-label={label}
              className="text-gray-400 hover:text-accent transition-colors"
            >
              {/* Icon size 20px — visible but not overpowering */}
              <Icon size={20} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
