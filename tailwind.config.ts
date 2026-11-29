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
        // Warm cream canvas with white card surfaces (light theme).
        obsidian: {
          DEFAULT: "#F6F3EC",
          800: "#FFFFFF",
          700: "#EFEADF",
          600: "#E5DFD2",
        },
        ivory: "#1C1B22",
        slatecool: "#5C5B66",
        // Electric violet accent (deepened for contrast on light).
        accent: {
          DEFAULT: "#6B3FE4",
          soft: "#8A6CFF",
          deep: "#5428E0",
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
        glow: "0 0 0 1px rgba(107,63,228,0.14), 0 24px 60px -26px rgba(107,63,228,0.4)",
        "glow-cyan": "0 0 0 1px rgba(56,232,216,0.2), 0 24px 70px -24px rgba(56,232,216,0.35)",
        card: "0 1px 0 0 rgba(255,255,255,0.6) inset, 0 24px 60px -34px rgba(28,27,34,0.28)",
      },
      backgroundImage: {
        // violet → fuchsia reads cleanly on the cream canvas
        "accent-gradient": "linear-gradient(110deg, #6B3FE4 0%, #C2136F 100%)",
        "accent-button": "linear-gradient(135deg, #7C3FEC 0%, #5428E0 100%)",
        "radial-spotlight":
          "radial-gradient(55% 45% at 50% 0%, rgba(107,63,228,0.14) 0%, rgba(194,19,111,0.05) 40%, transparent 72%)",
        "grid-faint":
          "linear-gradient(to right, rgba(0,0,0,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,0,0,0.035) 1px, transparent 1px)",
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
