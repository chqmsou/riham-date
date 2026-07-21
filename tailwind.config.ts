import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        void: "#0f0620",
        plum: "#2a1150",
        orchid: "#5b2a8f",
        rose: "#e8578a",
        blush: "#f7a6c1",
        gold: "#f0c987",
        pearl: "#f8f1ff",
      },
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        body: ["var(--font-body)", "sans-serif"],
      },
      backgroundImage: {
        "romantic-gradient":
          "radial-gradient(circle at 20% 20%, #3d1a6b 0%, transparent 45%), radial-gradient(circle at 80% 10%, #6b2a6b 0%, transparent 40%), radial-gradient(circle at 50% 90%, #1a0b35 0%, transparent 55%), linear-gradient(160deg, #0f0620 0%, #1c0a3a 45%, #2a1150 100%)",
      },
      boxShadow: {
        glass: "0 8px 32px 0 rgba(15, 6, 32, 0.55)",
        glow: "0 0 40px rgba(232, 87, 138, 0.35)",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0) translateX(0)" },
          "50%": { transform: "translateY(-24px) translateX(8px)" },
        },
        pulseHeart: {
          "0%, 100%": { transform: "scale(1)" },
          "50%": { transform: "scale(1.12)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "0% 50%" },
          "100%": { backgroundPosition: "200% 50%" },
        },
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        pulseHeart: "pulseHeart 1.6s ease-in-out infinite",
        shimmer: "shimmer 3s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
