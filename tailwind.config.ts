import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
    "./src/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        obsidian: {
          DEFAULT: "#07090E",
          800: "#0E121B",
          700: "#141926",
          600: "#1B2130",
        },
        ivory: "#F5F7FB",
        slatecool: "#949EB2",
        champagne: {
          DEFAULT: "#D8AC56",
          soft: "#E6C684",
          deep: "#B98F3C",
        },
      },
      fontFamily: {
        sans: ["var(--font-heebo)", "system-ui", "sans-serif"],
        serif: ["var(--font-frank-ruhl)", "Georgia", "serif"],
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(216,172,86,0.18), 0 24px 60px -24px rgba(216,172,86,0.25)",
        card: "0 1px 0 0 rgba(255,255,255,0.04) inset, 0 30px 80px -40px rgba(0,0,0,0.8)",
      },
      backgroundImage: {
        "radial-spotlight":
          "radial-gradient(60% 50% at 50% 0%, rgba(216,172,86,0.10) 0%, rgba(216,172,86,0.03) 35%, transparent 70%)",
        "grid-faint":
          "linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "pulse-soft": {
          "0%, 100%": { opacity: "0.6" },
          "50%": { opacity: "1" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.6s cubic-bezier(0.22,1,0.36,1) both",
        "pulse-soft": "pulse-soft 3.5s ease-in-out infinite",
        marquee: "marquee 32s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
