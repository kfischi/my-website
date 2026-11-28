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
        // Deep cool "ink" canvas with a faint violet undertone.
        obsidian: {
          DEFAULT: "#07070F",
          800: "#0D0D1A",
          700: "#141427",
          600: "#1D1D36",
        },
        ivory: "#F2F3FB",
        slatecool: "#9AA0BD",
        // Electric violet accent.
        accent: {
          DEFAULT: "#7C5CFF",
          soft: "#A594FF",
          deep: "#5B3EE8",
        },
        // Cyan secondary.
        cyan: {
          DEFAULT: "#38E8D8",
          soft: "#78F2E7",
          deep: "#15C3B6",
        },
      },
      fontFamily: {
        sans: ["var(--font-rubik)", "system-ui", "sans-serif"],
        // `font-serif` is kept for existing headlines but now renders Rubik.
        serif: ["var(--font-rubik)", "system-ui", "sans-serif"],
        display: ["var(--font-space)", "var(--font-rubik)", "sans-serif"],
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(124,92,255,0.22), 0 24px 70px -22px rgba(124,92,255,0.45)",
        "glow-cyan": "0 0 0 1px rgba(56,232,216,0.2), 0 24px 70px -24px rgba(56,232,216,0.35)",
        card: "0 1px 0 0 rgba(255,255,255,0.05) inset, 0 34px 90px -46px rgba(0,0,0,0.85)",
      },
      backgroundImage: {
        "accent-gradient": "linear-gradient(110deg, #A594FF 0%, #7C5CFF 42%, #38E8D8 100%)",
        // Readable button fill — violet → deep violet keeps white text legible
        // (the violet→cyan brand gradient is reserved for display text/accents).
        "accent-button": "linear-gradient(135deg, #7C5CFF 0%, #5B3EE8 100%)",
        "radial-spotlight":
          "radial-gradient(55% 45% at 50% 0%, rgba(124,92,255,0.18) 0%, rgba(56,232,216,0.06) 40%, transparent 72%)",
        "grid-faint":
          "linear-gradient(to right, rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.035) 1px, transparent 1px)",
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
        "aurora-one": {
          "0%, 100%": { transform: "translate(0, 0) scale(1)" },
          "50%": { transform: "translate(8%, 6%) scale(1.15)" },
        },
        "aurora-two": {
          "0%, 100%": { transform: "translate(0, 0) scale(1.1)" },
          "50%": { transform: "translate(-10%, 8%) scale(1)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.6s cubic-bezier(0.22,1,0.36,1) both",
        "pulse-soft": "pulse-soft 3.5s ease-in-out infinite",
        marquee: "marquee 32s linear infinite",
        "aurora-one": "aurora-one 18s ease-in-out infinite",
        "aurora-two": "aurora-two 22s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
