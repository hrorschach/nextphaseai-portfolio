import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          accent: "#7C3AED",
          dark: "#080808",
          surface: "#0f0f0f",
          elevated: "#141414",
        },
      },
      fontFamily: {
        display: ["var(--font-space-grotesk)", "system-ui", "sans-serif"],
        body: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        "widest-2": "0.3em",
        "widest-3": "0.35em",
      },
    },
  },
  plugins: [],
};

export default config;
