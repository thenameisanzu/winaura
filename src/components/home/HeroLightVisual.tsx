"use client";

import { motion } from "framer-motion";

/**
 * Unified animated vector backdrop for the Hero section.
 * Renders the exact same infinitely sharp SVG curves, traveling light pulses,
 * and floating glass prism across both Dark Mode and Light Mode.
 */
export function HeroLightVisual() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
    >
      {/* Subtle architectural grid foundation */}
      <div
        className="absolute inset-0 opacity-65 [mask-image:radial-gradient(ellipse_80%_70%_at_50%_45%,#000_25%,transparent_100%)]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgb(var(--fg) / 0.05) 1px, transparent 1px), linear-gradient(to bottom, rgb(var(--fg) / 0.05) 1px, transparent 1px)",
          backgroundSize: "52px 52px",
        }}
      />

      {/* Soft ambient color blooms */}
      <div className="animate-drift absolute left-[12%] top-10 h-80 w-96 rounded-full bg-sky/20 blur-[100px]" />
      <div className="animate-drift-slow absolute right-[12%] top-24 h-80 w-96 rounded-full bg-[rgb(var(--orange))]/15 blur-[100px]" />

      {/* Crisp animated vector ribbons & geometric aura */}
      <svg
        viewBox="0 0 1440 820"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full opacity-90"
      >
        <defs>
          <linearGradient id="wl-blue" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="rgb(var(--mint))" stopOpacity="0" />
            <stop offset="35%" stopColor="rgb(var(--cyan))" stopOpacity="0.5" />
            <stop offset="65%" stopColor="rgb(var(--mint))" stopOpacity="0.6" />
            <stop offset="100%" stopColor="rgb(var(--orange))" stopOpacity="0" />
          </linearGradient>

          <linearGradient id="wl-orange" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="rgb(var(--orange))" stopOpacity="0" />
            <stop offset="40%" stopColor="rgb(var(--orange))" stopOpacity="0.5" />
            <stop offset="70%" stopColor="rgb(var(--cyan))" stopOpacity="0.45" />
            <stop offset="100%" stopColor="rgb(var(--mint))" stopOpacity="0" />
          </linearGradient>

          <linearGradient id="wl-prism" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="rgb(var(--mint))" stopOpacity="0.24" />
            <stop offset="50%" stopColor="rgb(var(--fg))" stopOpacity="0.12" />
            <stop offset="100%" stopColor="rgb(var(--orange))" stopOpacity="0.22" />
          </linearGradient>
        </defs>

        {/* Sweeping neural / progress curves */}
        <path
          d="M-80 560 C 260 420, 520 620, 820 410 C 1080 230, 1280 290, 1520 180"
          stroke="url(#wl-blue)"
          strokeWidth="1.75"
        />
        <path
          d="M-60 610 C 300 470, 560 650, 860 450 C 1120 275, 1300 340, 1540 230"
          stroke="url(#wl-orange)"
          strokeWidth="1.5"
        />
        <path
          d="M-100 500 C 240 370, 480 570, 790 365 C 1050 190, 1250 245, 1500 135"
          stroke="url(#wl-blue)"
          strokeWidth="1.2"
          strokeOpacity="0.6"
        />

        {/* Animated traveling light pulses along the curves */}
        <motion.path
          d="M-80 560 C 260 420, 520 620, 820 410 C 1080 230, 1280 290, 1520 180"
          stroke="rgb(var(--mint))"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeDasharray="110 1600"
          animate={{ strokeDashoffset: [1710, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: "linear" }}
          opacity="0.75"
        />
        <motion.path
          d="M-60 610 C 300 470, 560 650, 860 450 C 1120 275, 1300 340, 1540 230"
          stroke="rgb(var(--orange))"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeDasharray="90 1600"
          animate={{ strokeDashoffset: [0, 1690] }}
          transition={{ duration: 8.5, repeat: Infinity, ease: "linear" }}
          opacity="0.7"
        />

        {/* Floating geometric glass prism & orbital rings */}
        <motion.g
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        >
          <circle
            cx="1090"
            cy="330"
            r="175"
            stroke="rgb(var(--fg))"
            strokeOpacity="0.09"
            strokeWidth="1.2"
            strokeDasharray="6 8"
          />
          <circle
            cx="1090"
            cy="330"
            r="125"
            stroke="rgb(var(--cyan))"
            strokeOpacity="0.22"
            strokeWidth="1.4"
          />
          {/* Faceted crystal polygon */}
          <polygon
            points="1090,220 1185,275 1185,385 1090,440 995,385 995,275"
            fill="url(#wl-prism)"
            stroke="rgb(var(--cyan))"
            strokeOpacity="0.32"
            strokeWidth="1.5"
          />
          <polyline
            points="995,275 1090,330 1185,275"
            stroke="rgb(var(--fg))"
            strokeOpacity="0.16"
            strokeWidth="1.2"
          />
          <line
            x1="1090"
            y1="330"
            x2="1090"
            y2="440"
            stroke="rgb(var(--orange))"
            strokeOpacity="0.32"
            strokeWidth="1.2"
          />
        </motion.g>

        {/* Subtle accent nodes */}
        <motion.circle
          cx="290"
          cy="495"
          r="5"
          fill="rgb(var(--cyan))"
          animate={{ opacity: [0.35, 0.85, 0.35], scale: [1, 1.35, 1] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.circle
          cx="820"
          cy="410"
          r="5"
          fill="rgb(var(--orange))"
          animate={{ opacity: [0.4, 0.9, 0.4], scale: [1, 1.35, 1] }}
          transition={{ duration: 5, delay: 1, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.circle
          cx="1240"
          cy="260"
          r="4.5"
          fill="rgb(var(--mint))"
          animate={{ opacity: [0.25, 0.7, 0.25] }}
          transition={{ duration: 4.5, delay: 0.5, repeat: Infinity, ease: "easeInOut" }}
        />
      </svg>

      {/* Soft center readability halo + seamless bottom fade */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_56%_48%_at_50%_46%,rgb(var(--bg)/0.8)_0%,transparent_100%)]" />
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-bg to-transparent" />
    </div>
  );
}
