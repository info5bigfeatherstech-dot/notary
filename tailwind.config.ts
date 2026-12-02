import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./data/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: "#0B1F3A",
        deepNavy: "#112A46",
        gold: { DEFAULT: "#C8A75D", hover: "#B8964A", dark: "#74591D" },
        ivory: "#FAF7F0",
        charcoal: "#2E2E2E",
        mist: "#E8E8E8",
      },
      fontFamily: {
        sans: ["var(--font-site)", "sans-serif"],
      },
      maxWidth: { site: "1200px" },
      boxShadow: {
        card: "0 8px 28px rgba(11, 31, 58, 0.06)",
      },
      borderRadius: { card: "12px" },
    },
  },
  plugins: [],
};

export default config;
