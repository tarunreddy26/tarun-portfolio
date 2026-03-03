import type { Config } from "tailwindcss";

const config: Config = {
  // Tell Tailwind where to scan for class usage — prevents unused CSS in production
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      // Register Satoshi as the default sans-serif font via CSS variable
      fontFamily: {
        sans: ["var(--font-satoshi)", "system-ui", "sans-serif"],
      },
      // Brand colors
      colors: {
        // Emerald accent — used for CTAs, hover states, underlines
        accent: "#10B981",
        // Off-white base background — warmer than pure white, easier on the eyes
        base: "#FAFAFA",
        // Dark text for headings and body
        ink: "#111827",
      },
    },
  },
  plugins: [],
};

export default config;
