import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        serif: ["var(--font-serif)", "Georgia", "serif"]
      },
      colors: {
        // Named "forest" from the first green design; it is the Nomy navy
        // (#05305F, sampled from the app icon) since 2026-12-02.
        forest: "#05305F",
        mint: "#7CC7F2",
        "mint-deep": "#2F8FD8",
        light: "#F5EAD8",
        cream: "#FBF7F0",
        sand: "#EEE0C8",
        sky: "#E3F2F9",
        border: "#D6C9B6",
        ink: "#0B1626"
      },
      borderRadius: {
        shell: "32px",
        pill: "999px"
      },
      boxShadow: {
        soft: "0 4px 24px -4px rgba(0, 61, 46, 0.14)",
        card: "0 2px 12px -2px rgba(0, 61, 46, 0.10), 0 0 0 1px rgba(0, 61, 46, 0.06)"
      },
      spacing: {
        section: "10rem"
      },
      maxWidth: {
        "8xl": "1440px"
      }
    }
  },
  plugins: []
};

export default config;
