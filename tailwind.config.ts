import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        bg: "#0a0b0d",
        surface: "#12141a",
        glass: "rgba(255, 255, 255, 0.06)",
        ink: "#f5f2eb",
        muted: "#a8a29a",
        gold: {
          DEFAULT: "#e4b15c",
          dim: "#b8924a",
          glow: "rgba(228, 177, 92, 0.35)",
        },
      },
      fontFamily: {
        sans: ["var(--font-noto-sans)", "PingFang TC", "Microsoft JhengHei", "sans-serif"],
        serif: ["var(--font-noto-serif)", "Songti TC", "serif"],
        display: ["var(--font-noto-serif)", "serif"],
      },
      boxShadow: {
        glass: "0 8px 32px rgba(0,0,0,0.45)",
        glow: "0 0 40px rgba(228, 177, 92, 0.15)",
      },
      backdropBlur: {
        glass: "16px",
      },
      animation: {
        float: "float 6s ease-in-out infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;