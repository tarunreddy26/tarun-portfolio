// ─── Plausible Analytics Script ──────────────────────────────────────────────
// Injects the Plausible analytics tracking script into the page.
// Plausible is privacy-friendly (no cookies, GDPR compliant, no data selling).
//
// The domain is read from the NEXT_PUBLIC_PLAUSIBLE_DOMAIN env variable.
// If the variable is not set (e.g. in local development), the script is skipped
// so you don't pollute your analytics with dev traffic.

import Script from "next/script";

export default function PlausibleScript() {
  const domain = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN;

  // Don't load the script if no domain is configured
  if (!domain) return null;

  return (
    <Script
      // next/script "afterInteractive" strategy loads the script after the page
      // is interactive — this avoids blocking the initial render (better performance)
      strategy="afterInteractive"
      data-domain={domain}
      src="https://plausible.io/js/script.js"
    />
  );
}
