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
        // Neon Pulse City palette
        neon: {
          cyan: "#00f5ff",
          pink: "#ff006e",
          purple: "#8338ec",
          yellow: "#ffbe0b",
          green: "#06d6a0",
        },
        // Dreamveil Forest palette
        dream: {
          lavender: "#c77dff",
          mint: "#80ffdb",
          peach: "#ffb347",
          rose: "#ff6b9d",
          gold: "#ffd700",
        },
        // Base
        void: "#050508",
        midnight: "#0d0d1a",
        slate: "#1a1a2e",
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      animation: {
        "pulse-neon": "pulse-neon 2s ease-in-out infinite",
        "float": "float 3s ease-in-out infinite",
        "shimmer": "shimmer 2s linear infinite",
        "glow": "glow 1.5s ease-in-out infinite alternate",
      },
      keyframes: {
        "pulse-neon": {
          "0%, 100%": { opacity: "1", filter: "brightness(1)" },
          "50%": { opacity: "0.8", filter: "brightness(1.4)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% center" },
          "100%": { backgroundPosition: "200% center" },
        },
        glow: {
          from: { textShadow: "0 0 10px currentColor, 0 0 20px currentColor" },
          to: { textShadow: "0 0 20px currentColor, 0 0 40px currentColor, 0 0 60px currentColor" },
        },
      },
      backgroundImage: {
        "neon-grid": "linear-gradient(rgba(0,245,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(0,245,255,0.05) 1px, transparent 1px)",
        "dream-gradient": "radial-gradient(ellipse at center, rgba(199,125,255,0.15) 0%, rgba(128,255,219,0.05) 50%, transparent 100%)",
        "radial-glow": "radial-gradient(ellipse 80% 80% at 50% 50%, rgba(0,245,255,0.1) 0%, transparent 70%)",
      },
      backgroundSize: {
        "grid": "40px 40px",
      },
    },
  },
  plugins: [],
};

export default config;
