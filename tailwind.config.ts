import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        slate: {
          primary: "#4A5568",
        },
        brick: {
          red: "#8B2635",
        },
        warm: {
          white: "#F7F5F0",
        },
        bg: {
          dark: "#1C1C1C",
        },
        rust: {
          deep: "#C0392B",
        },
        trust: {
          gold: "#D4A843",
        },
      },
      fontFamily: {
        oswald: ["var(--font-oswald)", "sans-serif"],
        inter: ["var(--font-inter)", "sans-serif"],
      },
      keyframes: {
        pulse_slow: {
          "0%, 100%": { opacity: "1", transform: "scale(1)" },
          "50%": { opacity: "0.85", transform: "scale(1.06)" },
        },
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(30px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        counterGlow: {
          "0%, 100%": { textShadow: "0 0 0px #D4A843" },
          "50%": { textShadow: "0 0 18px #D4A843" },
        },
      },
      animation: {
        pulse_slow: "pulse_slow 2.5s ease-in-out infinite",
        fadeUp: "fadeUp 0.7s ease-out forwards",
        counterGlow: "counterGlow 2s ease-in-out infinite",
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic":
          "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
      },
    },
  },
  plugins: [],
};

export default config;
