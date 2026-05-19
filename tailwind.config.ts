import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans:    ["Manrope", "sans-serif"],
        display: ["Manrope", "sans-serif"],
      },

      /* ── Brand colour palette ─────────────────────────────── */
      colors: {
        // Core dark
        ink:       "#0D1321",
        navy:      "#0D1321",
        // Grays
        graphite:  "#374151",
        slate1:    "#556070",
        slate2:    "#8899AA",
        cloud:     "#F8F8F8",
        card:      "#FFFFFF",
        // Gold family
        flavescent:"#FAE899",
        gamboge:   "#E69D13",
        gold:      "#E69D13",
        // Teal / viridian
        viridian:  "#119DA4",
        teal:      "#119DA4",
        beau:      "#BBDEF0",
        // Semantic
        critical:  "#EF4444",
        success:   "#22C55E",
      },

      /* ── Typography scale ─────────────────────────────────── */
      fontSize: {
        display:   ["clamp(3rem,5.5vw,5rem)", { lineHeight: "1.02", letterSpacing: "-0.03em" }],
        headline:  ["clamp(2rem,3.5vw,2.75rem)", { lineHeight: "1.15", letterSpacing: "-0.02em" }],
        "title-l": ["1.75rem",  { lineHeight: "1.25", letterSpacing: "-0.015em" }],
        "title-s": ["1.25rem",  { lineHeight: "1.3",  letterSpacing: "-0.01em" }],
        "body-l":  ["1.125rem", { lineHeight: "1.7"  }],
        "body-m":  ["1rem",     { lineHeight: "1.65" }],
      },

      /* ── Shadows ──────────────────────────────────────────── */
      boxShadow: {
        soft:    "0 2px 8px rgba(0,0,0,0.06)",
        lift:    "0 4px 20px rgba(0,0,0,0.09), 0 1px 4px rgba(0,0,0,0.04)",
        elevate: "0 12px 40px rgba(0,0,0,0.14), 0 3px 10px rgba(0,0,0,0.06)",
        gold:    "0 4px 24px rgba(230,157,19,0.40), 0 1px 6px rgba(230,157,19,0.20)",
        "card":  "0 1px 3px rgba(0,0,0,0.07), 0 1px 2px rgba(0,0,0,0.04)",
        "gold-subtle": "0 2px 12px rgba(230,157,19,0.20)",
      },

      /* ── Border colours ───────────────────────────────────── */
      borderColor: {
        "gold-subtle": "rgba(230,157,19,0.25)",
      },

      /* ── Animations ───────────────────────────────────────── */
      keyframes: {
        "float-slow": {
          "0%, 100%": { transform: "translateY(0px) rotate(0deg)" },
          "50%":       { transform: "translateY(-18px) rotate(1.5deg)" },
        },
        "float-slower": {
          "0%, 100%": { transform: "translateY(0px) rotate(0deg)" },
          "50%":       { transform: "translateY(-10px) rotate(-1deg)" },
        },
        "pulse-soft": {
          "0%, 100%": { opacity: "1" },
          "50%":       { opacity: "0.4" },
        },
        marquee: {
          from: { transform: "translateX(0)" },
          to:   { transform: "translateX(-50%)" },
        },
      },
      animation: {
        "float-slow":    "float-slow 6s ease-in-out infinite",
        "float-slower":  "float-slower 9s ease-in-out infinite",
        "pulse-soft":    "pulse-soft 2.4s ease-in-out infinite",
        "marquee":       "marquee 50s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
