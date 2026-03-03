// ─── Open Graph Metadata Builder ─────────────────────────────────────────────
// Centralizes the creation of Next.js Metadata objects with Open Graph and
// Twitter Card tags. This ensures every page (home, project detail, etc.)
// shares a consistent structure for how the site looks when shared on
// LinkedIn, Slack, Twitter, or iMessage.

import type { Metadata } from "next";

// The canonical base URL — used to build absolute URLs for OG images and page URLs
const BASE_URL = "https://tarunreddyalla.com";

interface BuildMetadataOptions {
  title: string;
  description: string;
  path?: string;        // URL path segment (e.g. "/projects/genai-bi-assistant")
  image?: string;       // Absolute path to OG image in /public (e.g. "/images/og-image.png")
}

// Builds a complete Next.js Metadata object for a given page.
// Call this in layout.tsx (site default) and in each page's generateMetadata().
export function buildMetadata({
  title,
  description,
  path = "",
  image = "/images/og-image.png",
}: BuildMetadataOptions): Metadata {
  // Construct the full canonical URL for this page
  const url = `${BASE_URL}${path}`;
  // Construct the full absolute URL for the OG image
  const imageUrl = `${BASE_URL}${image}`;

  return {
    title,
    description,

    // Open Graph — used by LinkedIn, Facebook, Slack, iMessage
    openGraph: {
      title,
      description,
      url,
      siteName: "Tarun Reddy Alla",
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
      type: "website",
      locale: "en_US",
    },

    // Twitter Card — large image card format
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [imageUrl],
    },

    // metadataBase tells Next.js the base URL for resolving relative metadata URLs
    metadataBase: new URL(BASE_URL),

    // Canonical URL for SEO — prevents duplicate content penalties
    alternates: {
      canonical: url,
    },
  };
}
