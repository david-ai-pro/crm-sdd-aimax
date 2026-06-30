import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        crm: {
          bg: "#0a0a0b",
          surface: "#111113",
          elevated: "#17171a",
          border: "#242428",
          muted: "#6b6b75",
          text: "#e8e8ea",
          accent: "#7c5cfc",
          accent2: "#0fb5cc",
          success: "#10b981",
          warning: "#f59e0b",
          danger: "#ef4444",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      boxShadow: {
        glow: "0 0 40px -10px #7c5cfc59",
      },
    },
  },
  plugins: [],
};

export default config;
