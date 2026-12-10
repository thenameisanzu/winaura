"use client";

import { motion } from "framer-motion";
import { Compass, FileText, Layers, Rocket, TrendingUp } from "lucide-react";
import { PROCESS } from "@/data/content";
import { Glass } from "@/components/ui/Glass";
import { Reveal } from "@/components/ui/Reveal";
import { Words } from "@/components/ui/Words";
import { cn, EASE } from "@/lib/utils";

const STAGE_ICONS = [Compass, FileText, Layers, Rocket, TrendingUp] as const;

const STAGE_GLOWS = [
  { primary: "rgb(var(--mint) / 0.24)", secondary: "rgb(var(--cyan) / 0.16)" },
  { primary: "rgb(var(--cyan) / 0.24)", secondary: "rgb(var(--mint) / 0.16)" },
  { primary: "rgb(var(--mint) / 0.2)", secondary: "rgb(var(--orange) / 0.2)" },
  { primary: "rgb(var(--orange) / 0.24)", secondary: "rgb(var(--cyan) / 0.16)" },
  { primary: "rgb(var(--mint) / 0.24)", secondary: "rgb(var(--orange) / 0.2)" },
] as const;

/**
 * Our process — Editorial Bento grid on tablet/desktop + vertical timeline spine on mobile.
 * Shows all 5 phases at a glance without scroll-pinning.
 */
export function ProcessScroll({
  heading = "A clear, *collaborative* process.",
  showLabel = true,
}: {
  heading?: string;
  showLabel?: boolean;
}) {
  return (
    <div className="py-8 lg:py-14">
      <div className="container-x">
        {/* Section header */}
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            {showLabel && (
              <Reveal>
                <p className="label">Our approach</p>
              </Reveal>
            )}
            <Words text={heading} className={showLabel ? "h2 mt-4" : "h2"} />
          </div>

          <Reveal delay={0.1}>
            <div className="inline-flex w-fit items-center gap-2.5 rounded-full border border-fg/12 bg-fg/[0.03] px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-fg/60">
              <span className="h-1.5 w-1.5 rounded-full bg-mint" />
              <span>0{PROCESS.length} Phases</span>
            </div>
          </Reveal>
        </div>

        {/* ---------- tablet & desktop: 3 + 2 editorial bento grid ---------- */}
        <div className="mt-10 hidden gap-5 md:grid md:grid-cols-2 lg:grid-cols-6">
          {PROCESS.map((stage, i) => {
            const Icon = STAGE_ICONS[i];
            const glow = STAGE_GLOWS[i];
            const isWide = i >= 3;

            return (
              <Reveal
                key={stage.title}
                delay={i * 0.06}
                y={20}
                className={cn(
                  isWide ? "lg:col-span-3" : "lg:col-span-2",
                  i === PROCESS.length - 1 && "md:col-span-2 lg:col-span-3"
                )}
              >
                <Glass
                  sheen
                  className="group relative flex h-full flex-col justify-between overflow-hidden rounded-[1.75rem] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-mint/35 lg:p-7"
                >
                  {/* Ambient dual-tone stage glow */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full opacity-75 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
                    style={{ background: glow.primary }}
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-20 left-1/4 h-44 w-44 rounded-full opacity-60 blur-3xl"
                    style={{ background: glow.secondary }}
                  />

                  {/* Watermark step numeral */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute right-6 top-3 select-none font-mono text-6xl font-bold tracking-tighter text-fg/[0.04]"
                  >
                    0{i + 1}
                  </span>

                  {/* Top phase bar */}
                  <div className="relative z-10 flex items-center justify-between">
                    <span className="inline-flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.18em] text-fg/55">
                      <span className="grid h-8 w-8 place-items-center rounded-xl border border-fg/15 bg-fg/[0.05] text-mint transition-colors duration-300 group-hover:border-mint/40">
                        <Icon className="h-4 w-4" strokeWidth={1.6} />
                      </span>
                      Phase 0{i + 1}
                    </span>
                  </div>

                  {/* Card body: vertical on top 3 cards, horizontal split on bottom 2 wide cards */}
                  <div
                    className={cn(
                      "relative z-10 mt-6 flex flex-1 gap-6",
                      isWide
                        ? "flex-col sm:flex-row sm:items-end sm:justify-between"
                        : "flex-col justify-between"
                    )}
                  >
                    <div className={cn(isWide && "sm:max-w-[60%]")}>
                      <h3 className="h3 text-fg">{stage.title}</h3>
                      <p className="mt-2.5 text-[0.96rem] leading-relaxed text-fg/70">
                        {stage.text}
                      </p>
                    </div>

                    {/* Architectural kinetic chamber */}
                    <div
                      className={cn(
                        "relative grid place-items-center overflow-hidden rounded-2xl border border-fg/10 bg-fg/[0.03] p-3",
                        isWide
                          ? "h-36 w-full shrink-0 sm:h-36 sm:w-36"
                          : "h-36 w-full"
                      )}
                    >
                      <span aria-hidden="true" className="pointer-events-none absolute left-2 top-2 h-2 w-2 border-l border-t border-fg/25" />
                      <span aria-hidden="true" className="pointer-events-none absolute right-2 top-2 h-2 w-2 border-r border-t border-fg/25" />
                      <span aria-hidden="true" className="pointer-events-none absolute bottom-2 left-2 h-2 w-2 border-b border-l border-fg/25" />
                      <span aria-hidden="true" className="pointer-events-none absolute bottom-2 right-2 h-2 w-2 border-b border-r border-fg/25" />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 opacity-30"
                        style={{
                          backgroundImage: "radial-gradient(rgb(var(--fg) / 0.16) 1px, transparent 1px)",
                          backgroundSize: "12px 12px",
                        }}
                      />
                      <div className="h-28 w-28">
                        <StageIllustration step={i} />
                      </div>
                    </div>
                  </div>
                </Glass>
              </Reveal>
            );
          })}
        </div>

        {/* ---------- mobile: editorial vertical timeline ---------- */}
        <div className="relative mt-8 pl-6 sm:pl-8 md:hidden">
          {/* Vertical timeline spine */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-4 left-[7px] top-4 w-px bg-gradient-to-b from-mint/60 via-cyan/40 to-[rgb(var(--orange))]/60 sm:left-[9px]"
          />

          <ol className="space-y-5">
            {PROCESS.map((p, i) => {
              const Icon = STAGE_ICONS[i];
              const glow = STAGE_GLOWS[i];
              return (
                <motion.li
                  key={p.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.55, delay: i * 0.05, ease: EASE }}
                  className="relative"
                >
                  {/* Spine node */}
                  <span
                    aria-hidden="true"
                    className="absolute -left-[22px] top-7 grid h-3.5 w-3.5 place-items-center rounded-full border border-mint/70 bg-bg shadow-[0_0_12px_rgb(var(--mint)/0.5)] sm:-left-[28px]"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[rgb(var(--orange))]" />
                  </span>

                  <Glass className="relative overflow-hidden rounded-[1.75rem] p-6 sm:p-7">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full blur-2xl"
                      style={{ background: glow.primary }}
                    />
                    {/* Watermark step numeral */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute right-5 top-2 select-none font-mono text-6xl font-bold tracking-tighter text-fg/[0.04]"
                    >
                      0{i + 1}
                    </span>

                    <div className="relative z-10 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3">
                          <span className="grid h-9 w-9 place-items-center rounded-xl border border-fg/15 bg-fg/[0.05] text-mint">
                            <Icon className="h-4 w-4" strokeWidth={1.6} />
                          </span>
                          <span className="font-mono text-xs uppercase tracking-[0.18em] text-mint">
                            Step 0{i + 1}
                          </span>
                        </div>
                        <h3 className="h3 mt-4">{p.title}</h3>
                        <p className="mt-2 leading-relaxed text-fg/65">{p.text}</p>
                      </div>

                      <div className="relative grid h-32 w-32 shrink-0 place-items-center self-end rounded-2xl border border-fg/10 bg-fg/[0.03] p-3 sm:self-center">
                        <StageIllustration step={i} />
                      </div>
                    </div>
                  </Glass>
                </motion.li>
              );
            })}
          </ol>
        </div>
      </div>
    </div>
  );
}

/** Rich, theme-adaptive animated SVG illustration for each of the 5 stages. */
function StageIllustration({ step }: { step: number }) {
  if (step === 0) {
    return (
      <svg viewBox="0 0 180 180" fill="none" className="relative z-10 h-full w-full">
        <defs>
          <linearGradient id="radarSweep" x1="90" y1="90" x2="156" y2="90" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="rgb(var(--mint))" stopOpacity="0.45" />
            <stop offset="100%" stopColor="rgb(var(--cyan))" stopOpacity="0" />
          </linearGradient>
        </defs>

        <motion.circle
          cx="90"
          cy="90"
          r="24"
          stroke="rgb(var(--mint))"
          strokeWidth="1.4"
          animate={{ r: [22, 70], opacity: [0.65, 0] }}
          transition={{ duration: 2.8, repeat: Infinity, ease: "easeOut" }}
        />
        <motion.circle
          cx="90"
          cy="90"
          r="66"
          stroke="rgb(var(--mint))"
          strokeOpacity="0.28"
          strokeWidth="1.5"
          strokeDasharray="5 6"
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          style={{ transformOrigin: "90px 90px" }}
        />
        <motion.g
          animate={{ rotate: 360 }}
          transition={{ duration: 4.5, repeat: Infinity, ease: "linear" }}
          style={{ transformOrigin: "90px 90px" }}
        >
          <path d="M90 90 L154 72 A66 66 0 0 1 154 108 Z" fill="url(#radarSweep)" />
          <line x1="90" y1="90" x2="154" y2="90" stroke="rgb(var(--mint))" strokeOpacity="0.65" strokeWidth="1.5" />
        </motion.g>
        <motion.circle
          cx="90"
          cy="90"
          r="42"
          stroke="rgb(var(--cyan))"
          strokeOpacity="0.45"
          strokeWidth="1.4"
          animate={{ scale: [0.96, 1.04, 0.96] }}
          transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformOrigin: "90px 90px" }}
        />
        <circle cx="90" cy="90" r="18" fill="rgb(var(--mint))" fillOpacity="0.16" stroke="rgb(var(--mint))" strokeWidth="1.75" />
        <motion.circle
          cx="90"
          cy="90"
          r="6"
          fill="rgb(var(--orange))"
          animate={{ scale: [1, 1.25, 1] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformOrigin: "90px 90px" }}
        />
        {[
          { cx: 136, cy: 54, r: 5, c: "rgb(var(--cyan))", d: 0 },
          { cx: 46, cy: 122, r: 4.5, c: "rgb(var(--orange))", d: 0.8 },
          { cx: 52, cy: 48, r: 3.5, c: "rgb(var(--mint))", d: 1.5 },
        ].map((n, idx) => (
          <motion.g key={idx}>
            <motion.circle
              cx={n.cx}
              cy={n.cy}
              r={n.r + 5}
              stroke={n.c}
              strokeOpacity="0.4"
              strokeWidth="1"
              animate={{ scale: [0.8, 1.4, 0.8], opacity: [0.6, 0, 0.6] }}
              transition={{ duration: 2.6, delay: n.d, repeat: Infinity }}
              style={{ transformOrigin: `${n.cx}px ${n.cy}px` }}
            />
            <circle cx={n.cx} cy={n.cy} r={n.r} fill={n.c} />
          </motion.g>
        ))}
      </svg>
    );
  }

  if (step === 1) {
    const nodes = [
      { x: 34, y: 132, c: "rgb(var(--mint))" },
      { x: 74, y: 94, c: "rgb(var(--cyan))" },
      { x: 112, y: 108, c: "rgb(var(--mint))" },
      { x: 148, y: 50, c: "rgb(var(--orange))" },
    ];
    return (
      <svg viewBox="0 0 180 180" fill="none" className="relative z-10 h-full w-full">
        <motion.rect
          x="28"
          y="30"
          width="66"
          height="14"
          rx="7"
          fill="rgb(var(--fg))"
          fillOpacity="0.09"
          animate={{ opacity: [0.5, 0.9, 0.5] }}
          transition={{ duration: 3, repeat: Infinity }}
        />
        <rect x="28" y="50" width="44" height="8" rx="4" fill="rgb(var(--fg))" fillOpacity="0.06" />
        <path
          d="M34 132 L74 94 L112 108 L148 50"
          stroke="rgb(var(--fg))"
          strokeOpacity="0.14"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <motion.path
          d="M34 132 L74 94 L112 108 L148 50"
          stroke="rgb(var(--cyan))"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: [0, 1, 1] }}
          transition={{ duration: 2.8, repeat: Infinity, repeatDelay: 0.8, ease: "easeInOut" }}
        />
        {nodes.map((pt, idx) => (
          <motion.g
            key={idx}
            animate={{ y: [0, -3.5, 0] }}
            transition={{ duration: 3, delay: idx * 0.3, repeat: Infinity, ease: "easeInOut" }}
          >
            <circle cx={pt.x} cy={pt.y} r="11" fill={pt.c} fillOpacity="0.16" stroke={pt.c} strokeWidth="1.75" />
            <motion.circle
              cx={pt.x}
              cy={pt.y}
              r="4"
              fill={pt.c}
              animate={{ scale: [1, 1.3, 1] }}
              transition={{ duration: 2.2, delay: idx * 0.4, repeat: Infinity }}
              style={{ transformOrigin: `${pt.x}px ${pt.y}px` }}
            />
          </motion.g>
        ))}
      </svg>
    );
  }

  if (step === 2) {
    return (
      <svg viewBox="0 0 180 180" fill="none" className="relative z-10 h-full w-full">
        <motion.rect
          x="26"
          y="34"
          width="128"
          height="112"
          rx="16"
          fill="rgb(var(--fg))"
          fillOpacity="0.045"
          stroke="rgb(var(--fg))"
          strokeOpacity="0.16"
          strokeWidth="1.5"
        />
        <circle cx="40" cy="46" r="2.2" fill="rgb(var(--orange))" fillOpacity="0.8" />
        <circle cx="48" cy="46" r="2.2" fill="rgb(var(--mint))" fillOpacity="0.8" />
        <circle cx="56" cy="46" r="2.2" fill="rgb(var(--cyan))" fillOpacity="0.8" />
        <motion.rect
          x="40"
          y="58"
          width="100"
          height="28"
          rx="8"
          fill="rgb(var(--cyan))"
          fillOpacity="0.18"
          stroke="rgb(var(--cyan))"
          strokeOpacity="0.55"
          strokeWidth="1.4"
          animate={{ y: [0, -3, 0] }}
          transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.rect
          x="40"
          y="94"
          width="46"
          height="38"
          rx="8"
          fill="rgb(var(--mint))"
          fillOpacity="0.18"
          stroke="rgb(var(--mint))"
          strokeOpacity="0.55"
          strokeWidth="1.4"
          animate={{ y: [0, 3, 0] }}
          transition={{ duration: 3.6, delay: 0.4, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.rect
          x="94"
          y="94"
          width="46"
          height="38"
          rx="8"
          fill="rgb(var(--orange))"
          fillOpacity="0.2"
          stroke="rgb(var(--orange))"
          strokeOpacity="0.6"
          strokeWidth="1.4"
          animate={{ y: [0, -3, 0] }}
          transition={{ duration: 3.6, delay: 0.8, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.g
          animate={{ x: [0, 44, 16, 0], y: [0, -18, 10, 0] }}
          transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <path
            d="M72 96 L84 104 L78 106 L75 112 Z"
            fill="rgb(var(--fg))"
            stroke="rgb(var(--bg))"
            strokeWidth="1"
          />
        </motion.g>
      </svg>
    );
  }

  if (step === 3) {
    return (
      <svg viewBox="0 0 180 180" fill="none" className="relative z-10 h-full w-full">
        <motion.circle
          cx="90"
          cy="94"
          r="26"
          stroke="rgb(var(--orange))"
          strokeWidth="1.4"
          animate={{ r: [24, 68], opacity: [0.6, 0] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: "easeOut" }}
        />
        <circle cx="90" cy="92" r="44" stroke="rgb(var(--cyan))" strokeOpacity="0.32" strokeWidth="1.4" strokeDasharray="4 5" />
        {[
          { x: 46, y1: 54, y2: 78, d: 0 },
          { x: 134, y1: 48, y2: 74, d: 0.5 },
          { x: 56, y1: 102, y2: 124, d: 1 },
          { x: 126, y1: 100, y2: 120, d: 1.4 },
        ].map((s, idx) => (
          <motion.line
            key={idx}
            x1={s.x}
            y1={s.y1}
            x2={s.x}
            y2={s.y2}
            stroke="rgb(var(--mint))"
            strokeOpacity="0.5"
            strokeWidth="1.5"
            strokeLinecap="round"
            animate={{ y: [-8, 16], opacity: [0, 0.8, 0] }}
            transition={{ duration: 1.4, delay: s.d, repeat: Infinity, ease: "easeIn" }}
          />
        ))}
        <motion.g
          animate={{ y: [5, -6, 5] }}
          transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
        >
          <path
            d="M90 38 L113 86 L97 82 L97 118 L83 118 L83 82 L67 86 Z"
            fill="rgb(var(--mint))"
            fillOpacity="0.24"
            stroke="rgb(var(--mint))"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <circle cx="90" cy="72" r="4" fill="rgb(var(--cyan))" />
          <motion.path
            d="M84 122 L90 144 L96 122 Z"
            fill="rgb(var(--orange))"
            animate={{ scaleY: [0.75, 1.25, 0.75], opacity: [0.7, 1, 0.7] }}
            transition={{ duration: 0.45, repeat: Infinity, ease: "easeInOut" }}
            style={{ transformOrigin: "90px 122px" }}
          />
        </motion.g>
      </svg>
    );
  }

  const bars = [
    { x: 34, h: 36, c: "rgb(var(--mint))", d: 0 },
    { x: 63, h: 54, c: "rgb(var(--cyan))", d: 0.18 },
    { x: 92, h: 76, c: "rgb(var(--mint))", d: 0.36 },
    { x: 121, h: 100, c: "rgb(var(--orange))", d: 0.54 },
  ];
  return (
    <svg viewBox="0 0 180 180" fill="none" className="relative z-10 h-full w-full">
      <line x1="28" y1="142" x2="152" y2="142" stroke="rgb(var(--fg))" strokeOpacity="0.16" strokeWidth="1.5" strokeLinecap="round" />
      {bars.map((b, idx) => (
        <motion.rect
          key={idx}
          x={b.x}
          y={142 - b.h}
          width="21"
          height={b.h}
          rx="6"
          fill={b.c}
          fillOpacity="0.22"
          stroke={b.c}
          strokeWidth="1.5"
          animate={{ scaleY: [0.9, 1.05, 0.9] }}
          transition={{ duration: 2.8, delay: b.d, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformOrigin: `${b.x + 10.5}px 142px` }}
        />
      ))}
      <motion.path
        d="M34 96 C 68 88, 98 64, 134 32"
        stroke="rgb(var(--orange))"
        strokeWidth="2.4"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: [0, 1, 1] }}
        transition={{ duration: 2.4, repeat: Infinity, repeatDelay: 1, ease: "easeOut" }}
      />
      <motion.circle
        cx="134"
        cy="32"
        r="10"
        stroke="rgb(var(--orange))"
        strokeWidth="1.2"
        animate={{ scale: [0.8, 1.6, 0.8], opacity: [0.7, 0, 0.7] }}
        transition={{ duration: 2.2, repeat: Infinity }}
        style={{ transformOrigin: "134px 32px" }}
      />
      <circle cx="134" cy="32" r="4.5" fill="rgb(var(--orange))" />
    </svg>
  );
}
