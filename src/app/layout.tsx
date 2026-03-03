// ─── Root Layout ──────────────────────────────────────────────────────────────
// This wraps every page in the app. It defines:
// - The Satoshi font via CSS variable (declared in globals.css)
// - Default Open Graph metadata (overridden per page where needed)
// - The Navbar and Footer that appear on every page
// - The Plausible analytics script

import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PlausibleScript from "@/components/analytics/PlausibleScript";
import { buildMetadata } from "@/lib/metadata";

// Default site-wide metadata — individual pages override this via their own
// exported `metadata` object or `generateMetadata()` function
export const metadata: Metadata = buildMetadata({
  title: "Tarun Reddy Alla — Data Engineer & AI/ML Specialist",
  description:
    "MS MIS graduate from Northern Arizona University specializing in data engineering, AI/ML, and business intelligence. Open to full-time roles with H-1B sponsorship.",
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    // lang="en" — important for accessibility screen readers and SEO
    // font-sans — applies the Satoshi font stack from tailwind.config.ts
    // antialiased — smoother text rendering on most screens
    <html lang="en" className="font-sans antialiased">
      <body className="bg-base text-ink">

        {/* Fixed top navigation — stays visible as the user scrolls */}
        <Navbar />

        {/* Main page content — each route's page.tsx renders here */}
        <main>{children}</main>

        {/* Footer with social links and copyright */}
        <Footer />

        {/* Plausible analytics script — loads after page is interactive, non-blocking */}
        <PlausibleScript />
      </body>
    </html>
  );
}
