import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["Cinzel", "Trajan Pro", "Georgia", "serif"],
        mono: ["var(--font-jetbrains-mono)", "ui-monospace", "monospace"],
      },
      colors: {
        cavern: "#0A0E14",
        "cavern-deep": "#070A0F",
        "cavern-stone": "#131924",
        ivory: "#EDF2F7",
        mist: "#8B96A8",
        "mist-dim": "#5A6578",
        soul: "#7CC4FA",
        lantern: "#E8B25D",
        flora: "#5EEAD4",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
