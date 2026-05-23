import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#0A0A09",
        graphite: "#1B1B19",
        charcoal: "#2B2A27",
        concrete: "#D5D0C6",
        fog: "#EDE8DF",
        bone: "#F8F4EB",
        smoke: "#A19C92",
        line: "rgba(10, 10, 9, 0.12)",
      },
      fontFamily: {
        sans: ["var(--font-sans)"],
        mono: ["var(--font-mono)"],
        serif: ["var(--font-serif)"],
      },
      boxShadow: {
        soft: "0 28px 80px rgba(10, 10, 9, 0.12)",
        product: "0 42px 110px rgba(0, 0, 0, 0.35)",
      },
      transitionTimingFunction: {
        premium: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
