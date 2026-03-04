"use client"; // Navbar needs client-side JS for mobile menu toggle and scroll detection

import { useState, useEffect } from "react";
import Link from "next/link";

// Navigation links — href uses anchor IDs that map to section `id` attributes on the home page
const NAV_LINKS = [
  { label: "Experience", href: "#experience" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  // Controls the mobile hamburger menu open/closed state
  const [menuOpen, setMenuOpen] = useState(false);

  // When the user has scrolled down, add a subtle background/shadow to the navbar
  // so it stays readable over page content
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close the mobile menu when a nav link is clicked (smooth scroll to section)
  const handleLinkClick = () => setMenuOpen(false);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-base/90 backdrop-blur-md shadow-sm border-b border-gray-100"
          : "bg-transparent"
      }`}
    >
      <nav className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">

        {/* Logo / Name — links back to the top of the page */}
        <Link
          href="/"
          className="text-ink font-bold text-lg tracking-tight hover:text-accent transition-colors"
        >
          Tarun Reddy Alla
        </Link>

        {/* Desktop navigation links — hidden on mobile */}
        <ul className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map(({ label, href }) => (
            <li key={label}>
              <a
                href={href}
                className="text-sm font-medium text-gray-600 hover:text-accent transition-colors"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>

        {/* Mobile hamburger button — only visible on small screens */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          {/* Three bars that form the hamburger icon */}
          <span
            className={`block w-6 h-0.5 bg-ink transition-all duration-300 ${
              menuOpen ? "rotate-45 translate-y-2" : ""
            }`}
          />
          <span
            className={`block w-6 h-0.5 bg-ink transition-all duration-300 ${
              menuOpen ? "opacity-0" : ""
            }`}
          />
          <span
            className={`block w-6 h-0.5 bg-ink transition-all duration-300 ${
              menuOpen ? "-rotate-45 -translate-y-2" : ""
            }`}
          />
        </button>
      </nav>

      {/* Mobile dropdown menu — slides down when hamburger is clicked */}
      {menuOpen && (
        <div className="md:hidden bg-base border-b border-gray-100 px-6 py-4">
          <ul className="flex flex-col gap-4">
            {NAV_LINKS.map(({ label, href }) => (
              <li key={label}>
                <a
                  href={href}
                  onClick={handleLinkClick}
                  className="text-base font-medium text-gray-700 hover:text-accent transition-colors"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
