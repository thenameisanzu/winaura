"use client";

import { motion } from "framer-motion";
import { BookOpen, Code2, Megaphone, PenTool, Search, Sparkles } from "lucide-react";

const LEFT_NODES = [
  { icon: Code2, label: "Web", top: "24%", left: "7%", color: "text-sky", delay: 0 },
  { icon: Megaphone, label: "Marketing", top: "50%", left: "4%", color: "text-[rgb(var(--orange))]", delay: 0.7 },
  { icon: Search, label: "SEO", top: "75%", left: "8%", color: "text-mint", delay: 1.4 },
] as const;

const RIGHT_NODES = [
  { icon: PenTool, label: "Branding", top: "24%", right: "7%", color: "text-[rgb(var(--orange))]", delay: 0.4 },
  { icon: BookOpen, label: "Publishing", top: "50%", right: "4%", color: "text-mint", delay: 1.1 },
  { icon: Sparkles, label: "AI", top: "75%", right: "8%", color: "text-sky", delay: 1.8 },
] as const;

const STREAMS = [
  // Left streams converging to center
  { d: "M 90 190 C 310 190, 440 360, 720 400", color: "rgb(var(--cyan))", dur: 5.5, delay: 0, rev: false },
  { d: "M 60 410 C 280 410, 460 405, 720 405", color: "rgb(var(--orange))", dur: 6.2, delay: 0.8, rev: false },
  { d: "M 105 620 C 330 620, 450 445, 720 410", color: "rgb(var(--mint))", dur: 5.8, delay: 1.5, rev: false },
  // Right streams converging to center
  { d: "M 1350 190 C 1130 190, 1000 360, 720 400", color: "rgb(var(--orange))", dur: 5.9, delay: 0.4, rev: true },
  { d: "M 1380 410 C 1160 410, 980 405, 720 405", color: "rgb(var(--mint))", dur: 6.4, delay: 1.1, rev: true },
  { d: "M 1335 620 C 1110 620, 990 445, 720 410", color: "rgb(var(--cyan))", dur: 5.4, delay: 1.9, rev: true },
] as const;

/**
 * Option 2: Neural Service Streams & Liquid-Glass Crystal Prism.
 * Six service-connected Bezier streams carry traveling light pulses from
 * liquid-glass service nodes into a central floating crystal prism.
 */
export function HeroLightVisual() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
    >
      {/* Subtle architectural grid foundation */}
      <div
        className="absolute inset-0 opacity-55 [mask-image:radial-gradient(ellipse_82%_72%_at_50%_46%,#000_25%,transparent_100%)]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgb(var(--fg) / 0.045) 1px, transparent 1px), linear-gradient(to bottom, rgb(var(--fg) / 0.045) 1px, transparent 1px)",
          backgroundSize: "52px 52px",
        }}
      />

      {/* Ambient dual-tone aura */}
      <div className="animate-drift absolute left-[18%] top-16 h-80 w-96 rounded-full bg-sky/20 blur-[115px]" />
      <div className="animate-drift-slow absolute right-[18%] top-28 h-80 w-96 rounded-full bg-[rgb(var(--orange))]/15 blur-[115px]" />

      {/* Neural Bezier Vector Streams + Central Glass Prism */}
      <svg
        viewBox="0 0 1440 820"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
      >
        <defs>
          <linearGradient id="prism-face-1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="rgb(var(--mint))" stopOpacity="0.24" />
            <stop offset="50%" stopColor="rgb(var(--fg))" stopOpacity="0.06" />
            <stop offset="100%" stopColor="rgb(var(--cyan))" stopOpacity="0.18" />
          </linearGradient>
          <linearGradient id="prism-face-2" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="rgb(var(--orange))" stopOpacity="0.22" />
            <stop offset="100%" stopColor="rgb(var(--mint))" stopOpacity="0.08" />
          </linearGradient>
        </defs>

        {/* Base stream curves & traveling light pulses */}
        {STREAMS.map((s, idx) => (
          <g key={idx}>
            <path
              d={s.d}
              stroke={s.color}
              strokeOpacity="0.22"
              strokeWidth="1.4"
            />
            <motion.path
              d={s.d}
              stroke={s.color}
              strokeWidth="2.6"
              strokeLinecap="round"
              strokeDasharray="95 900"
              animate={{ strokeDashoffset: s.rev ? [0, 995] : [995, 0] }}
              transition={{
                duration: s.dur,
                delay: s.delay,
                repeat: Infinity,
                ease: "linear",
              }}
              opacity="0.8"
            />
          </g>
        ))}

        {/* Central Frosted Liquid-Glass Crystal Prism */}
        <motion.g
          animate={{ y: [0, -10, 0], scale: [0.99, 1.02, 0.99] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformOrigin: "720px 405px" }}
        >
          {/* Outer orbital ring */}
          <motion.circle
            cx="720"
            cy="405"
            r="235"
            stroke="rgb(var(--fg))"
            strokeOpacity="0.09"
            strokeWidth="1.2"
            strokeDasharray="6 10"
            animate={{ rotate: 360 }}
            transition={{ duration: 48, repeat: Infinity, ease: "linear" }}
            style={{ transformOrigin: "720px 405px" }}
          />
          <circle
            cx="720"
            cy="405"
            r="175"
            stroke="rgb(var(--cyan))"
            strokeOpacity="0.18"
            strokeWidth="1.4"
          />

          {/* Faceted hexagonal crystal */}
          <polygon
            points="720,245 858,325 858,485 720,565 582,485 582,325"
            fill="url(#prism-face-1)"
            stroke="rgb(var(--mint))"
            strokeOpacity="0.32"
            strokeWidth="1.5"
          />
          {/* Inner refraction facets */}
          <polygon
            points="720,245 858,325 720,405 582,325"
            fill="url(#prism-face-2)"
            opacity="0.7"
          />
          <polyline
            points="582,325 720,405 858,325"
            stroke="rgb(var(--fg))"
            strokeOpacity="0.18"
            strokeWidth="1.2"
          />
          <line
            x1="720"
            y1="405"
            x2="720"
            y2="565"
            stroke="rgb(var(--orange))"
            strokeOpacity="0.35"
            strokeWidth="1.4"
          />
        </motion.g>
      </svg>

      {/* Left Liquid-Glass Service Nodes (Desktop & large tablets) */}
      {LEFT_NODES.map((n) => {
        const Icon = n.icon;
        return (
          <motion.div
            key={n.label}
            style={{ top: n.top, left: n.left }}
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 5.5, delay: n.delay, repeat: Infinity, ease: "easeInOut" }}
            className="glass absolute hidden -translate-y-1/2 items-center gap-2.5 rounded-full py-2 pl-2.5 pr-3.5 shadow-lg lg:flex"
          >
            <span className={`grid h-8 w-8 place-items-center rounded-full bg-fg/[0.06] ${n.color}`}>
              <Icon className="h-4 w-4" strokeWidth={1.75} />
            </span>
            <span className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-fg/75">
              {n.label}
            </span>
          </motion.div>
        );
      })}

      {/* Right Liquid-Glass Service Nodes (Desktop & large tablets) */}
      {RIGHT_NODES.map((n) => {
        const Icon = n.icon;
        return (
          <motion.div
            key={n.label}
            style={{ top: n.top, right: n.right }}
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 6, delay: n.delay, repeat: Infinity, ease: "easeInOut" }}
            className="glass absolute hidden -translate-y-1/2 items-center gap-2.5 rounded-full py-2 pl-3.5 pr-2.5 shadow-lg lg:flex"
          >
            <span className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-fg/75">
              {n.label}
            </span>
            <span className={`grid h-8 w-8 place-items-center rounded-full bg-fg/[0.06] ${n.color}`}>
              <Icon className="h-4 w-4" strokeWidth={1.75} />
            </span>
          </motion.div>
        );
      })}

      {/* Soft center readability halo + seamless bottom fade */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_52%_46%_at_50%_47%,rgb(var(--bg)/0.78)_0%,transparent_100%)]" />
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-bg to-transparent" />
    </div>
  );
}
