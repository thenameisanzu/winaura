import type { Config } from "tailwindcss";

// Tokens are CSS variables in globals.css; Tailwind maps to them.
const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "rgb(var(--bg) / <alpha-value>)",
        fg: "rgb(var(--fg) / <alpha-value>)",
        white: "rgb(var(--ink) / <alpha-value>)",
        mint: "rgb(var(--mint) / <alpha-value>)",
        sky: "rgb(var(--cyan) / <alpha-value>)",
        violet: "rgb(var(--violet) / <alpha-value>)",
      },
      fontFamily: {
        sans: ["'Geist Variable'", "system-ui", "sans-serif"],
        mono: ["'Geist Mono Variable'", "ui-monospace", "monospace"],
      },
      screens: { xs: "420px" },
      keyframes: {
        drift: {
          "0%,100%": { transform: "translate3d(0,0,0) scale(1)" },
          "50%": { transform: "translate3d(4%,-3%,0) scale(1.08)" },
        },
        pulseDot: {
          "0%": { transform: "scale(1)", opacity: ".7" },
          "100%": { transform: "scale(2.6)", opacity: "0" },
        },
        caret: { "50%": { opacity: "0" } },
        dash: { to: { strokeDashoffset: "-24" } },
        bob: {
          "0%,100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-6px)" },
        },
        shimmer: { to: { transform: "translateX(100%)" } },
        bar: { "0%": { transform: "scaleX(.15)" }, "100%": { transform: "scaleX(1)" } },
      },
      animation: {
        drift: "drift 22s ease-in-out infinite",
        "drift-slow": "drift 34s ease-in-out infinite reverse",
        "pulse-dot": "pulseDot 2s ease-out infinite",
        caret: "caret 1s steps(1) infinite",
        dash: "dash 1.2s linear infinite",
        bob: "bob 5s ease-in-out infinite",
        shimmer: "shimmer 2.4s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
export default config;
