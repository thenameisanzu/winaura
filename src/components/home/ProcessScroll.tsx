"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { CheckCircle2, Compass, FileText, Layers, Rocket, TrendingUp } from "lucide-react";
import { PROCESS } from "@/data/content";
import { Glass } from "@/components/ui/Glass";
import { Reveal } from "@/components/ui/Reveal";
import { Words } from "@/components/ui/Words";
import { cn, EASE } from "@/lib/utils";

const STAGE_META = [
  {
    icon: Compass,
    chips: ["Business Goals", "Audience Clarity", "Requirement Audit"],
  },
  {
    icon: FileText,
    chips: ["Defined Scope", "Clear Milestones", "Solution Architecture"],
  },
  {
    icon: Layers,
    chips: ["Design & Build", "Stage Reviews", "Quality Craft"],
  },
  {
    icon: Rocket,
    chips: ["Thorough Testing", "Performance Check", "Smooth Handover"],
  },
  {
    icon: TrendingUp,
    chips: ["Agreed Support", "Continuous Refinement", "Scale & Growth"],
  },
] as const;

/**
 * Our process.
 *  Desktop: pinned section – scrolling (or clicking a step) advances the active stage card.
 *  Mobile : five clean stacked glass cards with animated stage badges.
 */
export function ProcessScroll({
  heading = "A clear, *collaborative* process.",
  showLabel = true,
}: {
  heading?: string;
  showLabel?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  useMotionValueEvent(scrollYProgress, "change", (p) =>
    setActive(Math.max(0, Math.min(PROCESS.length - 1, Math.floor(p * PROCESS.length * 0.999))))
  );

  return (
    <>
      {/* ---------- desktop: pinned ---------- */}
      <div ref={ref} className="relative hidden h-[280vh] lg:block">
        <div className="sticky top-0 flex h-svh items-center">
          <div className="container-x grid grid-cols-12 items-center gap-14">
            <div className="col-span-5">
              {showLabel && <p className="label">Our approach</p>}
              <Words text={heading} className={showLabel ? "h2 mt-6" : "h2"} />
              <ol className="mt-10 space-y-1.5">
                {PROCESS.map((p, i) => (
                  <li key={p.title}>
                    <button
                      type="button"
                      onClick={() => setActive(i)}
                      className={cn(
                        "w-full rounded-2xl px-5 py-4 text-left transition-all duration-500",
                        i === active ? "glass shadow-sm" : "opacity-45 hover:opacity-80"
                      )}
                    >
                      <div className="flex items-center justify-between gap-4">
                        <div className="flex items-center gap-4">
                          <span className={cn("font-mono text-xs transition-colors", i === active ? "text-mint" : "text-fg/50")}>
                            0{i + 1}
                          </span>
                          <span className="text-xl font-medium tracking-tight">{p.title}</span>
                        </div>
                        {i < active && <CheckCircle2 className="h-4 w-4 text-mint/70" strokeWidth={1.8} />}
                      </div>
                    </button>
                  </li>
                ))}
              </ol>
            </div>

            <div className="col-span-7">
              <StageCard active={active} onSelect={setActive} />
            </div>
          </div>
        </div>
      </div>

      {/* ---------- mobile / tablet: stacked ---------- */}
      <div className="container-x lg:hidden">
        {showLabel && <Reveal><p className="label">Our approach</p></Reveal>}
        <Words text={heading} className={showLabel ? "h2 mt-6" : "h2"} />
        <ol className="mt-10 space-y-3">
          {PROCESS.map((p, i) => {
            const Icon = STAGE_META[i].icon;
            return (
              <Reveal key={p.title} y={20}>
                <Glass as="li" className="rounded-[1.75rem] p-6">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs uppercase tracking-[0.18em] text-mint">Step 0{i + 1}</span>
                    <span className="grid h-9 w-9 place-items-center rounded-xl border border-fg/10 bg-fg/[0.04] text-mint">
                      <Icon className="h-4 w-4" strokeWidth={1.6} />
                    </span>
                  </div>
                  <h3 className="h3 mt-3">{p.title}</h3>
                  <p className="mt-2 leading-relaxed text-fg/65">{p.text}</p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {STAGE_META[i].chips.map((chip) => (
                      <span
                        key={chip}
                        className="rounded-full border border-fg/10 bg-fg/[0.03] px-2.5 py-1 text-[11px] text-fg/65"
                      >
                        {chip}
                      </span>
                    ))}
                  </div>
                </Glass>
              </Reveal>
            );
          })}
        </ol>
      </div>
    </>
  );
}

/** Executive stage card with animated stage illustration, deliverables & interactive progress. */
function StageCard({ active, onSelect }: { active: number; onSelect: (i: number) => void }) {
  const stage = PROCESS[active];
  const meta = STAGE_META[active];
  const Icon = meta.icon;

  return (
    <Glass strong className="relative overflow-hidden rounded-[2rem]">
      {/* Subtle ambient glow matching active stage */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-sky/15 blur-3xl transition-opacity duration-700"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-12 h-64 w-64 rounded-full bg-[rgb(var(--orange))]/10 blur-3xl"
      />

      {/* Header bar */}
      <div className="relative z-10 flex items-center justify-between border-b border-fg/10 px-8 py-5 font-mono text-[11px] uppercase tracking-[0.16em] text-fg/50">
        <span>Stage 0{active + 1} of 0{PROCESS.length}</span>
        <span className="inline-flex items-center gap-2 text-fg/70">
          <span className="h-1.5 w-1.5 rounded-full bg-[rgb(var(--orange))]" />
          {stage.title}
        </span>
      </div>

      {/* Main split stage: copy on left, animated vector visual on right */}
      <div className="relative z-10 grid min-h-[310px] items-center gap-6 p-8 sm:grid-cols-12 sm:p-10">
        <div className="sm:col-span-7">
          <AnimatePresence mode="wait">
            <motion.div
              key={stage.title}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.4, ease: EASE }}
            >
              <div className="inline-flex items-center gap-3">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-fg/15 bg-fg/[0.05] text-mint">
                  <Icon className="h-5 w-5" strokeWidth={1.6} />
                </span>
                <span className="font-mono text-xs uppercase tracking-[0.16em] text-fg/45">
                  Phase 0{active + 1}
                </span>
              </div>

              <h3 className="mt-6 text-[clamp(2rem,3.2vw,2.75rem)] font-medium leading-[1.08] tracking-[-0.035em]">
                {stage.title}
              </h3>
              <p className="mt-4 max-w-md text-base leading-relaxed text-fg/70 sm:text-lg">
                {stage.text}
              </p>

              {/* Deliverables / focus chips */}
              <div className="mt-6 flex flex-wrap gap-2">
                {meta.chips.map((chip) => (
                  <span
                    key={chip}
                    className="rounded-full border border-fg/10 bg-fg/[0.04] px-3 py-1 text-xs font-medium text-fg/75"
                  >
                    {chip}
                  </span>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Right: Animated stage artwork (works in both light & dark modes) */}
        <div className="flex items-center justify-center sm:col-span-5">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.45, ease: EASE }}
              className="relative grid h-52 w-52 place-items-center rounded-3xl border border-fg/10 bg-fg/[0.03] p-4 backdrop-blur-md"
            >
              <StageIllustration step={active} />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Interactive progress bar */}
      <div className="relative z-10 border-t border-fg/10 px-8 py-6">
        <div className="grid grid-cols-5 gap-2.5">
          {PROCESS.map((p, i) => (
            <button
              key={p.title}
              type="button"
              onClick={() => onSelect(i)}
              className="group space-y-2 text-left"
            >
              <div className="h-1.5 overflow-hidden rounded-full bg-fg/10">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-mint via-sky to-[rgb(var(--orange))]"
                  initial={false}
                  animate={{ width: i <= active ? "100%" : "0%" }}
                  transition={{ duration: 0.5, ease: EASE }}
                />
              </div>
              <p className={cn("font-mono text-[10px] uppercase tracking-[0.14em] transition-colors group-hover:text-fg", i <= active ? "text-fg/85" : "text-fg/35")}>
                {p.title}
              </p>
            </button>
          ))}
        </div>
      </div>
    </Glass>
  );
}

/** Crisp, theme-adaptive animated SVG illustration for each of the 5 stages. */
function StageIllustration({ step }: { step: number }) {
  if (step === 0) {
    // 01 Discover: pulsing radar rings & insight nodes
    return (
      <svg viewBox="0 0 180 180" fill="none" className="h-full w-full">
        <motion.circle
          cx="90" cy="90" r="66"
          stroke="rgb(var(--mint))" strokeOpacity="0.25" strokeWidth="1.5" strokeDasharray="5 6"
          animate={{ rotate: 360 }}
          transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
          style={{ transformOrigin: "90px 90px" }}
        />
        <motion.circle
          cx="90" cy="90" r="44"
          stroke="rgb(var(--cyan))" strokeOpacity="0.45" strokeWidth="1.5"
          animate={{ scale: [0.95, 1.05, 0.95] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformOrigin: "90px 90px" }}
        />
        <circle cx="90" cy="90" r="20" fill="rgb(var(--mint))" fillOpacity="0.14" stroke="rgb(var(--mint))" strokeWidth="1.75" />
        <circle cx="90" cy="90" r="6" fill="rgb(var(--orange))" />
        <motion.circle
          cx="134" cy="54" r="5" fill="rgb(var(--cyan))"
          animate={{ opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 2.5, repeat: Infinity }}
        />
        <motion.circle
          cx="46" cy="122" r="4.5" fill="rgb(var(--orange))"
          animate={{ opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 3, delay: 0.7, repeat: Infinity }}
        />
      </svg>
    );
  }

  if (step === 1) {
    // 02 Plan: connected milestone blueprint nodes
    return (
      <svg viewBox="0 0 180 180" fill="none" className="h-full w-full">
        <motion.path
          d="M36 130 L74 96 L112 108 L146 52"
          stroke="rgb(var(--cyan))" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
          strokeDasharray="6 6"
          animate={{ strokeDashoffset: [24, 0] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "linear" }}
        />
        {[
          { x: 36, y: 130, c: "rgb(var(--mint))" },
          { x: 74, y: 96, c: "rgb(var(--cyan))" },
          { x: 112, y: 108, c: "rgb(var(--mint))" },
          { x: 146, y: 52, c: "rgb(var(--orange))" },
        ].map((pt, idx) => (
          <motion.g
            key={idx}
            animate={{ y: [0, -4, 0] }}
            transition={{ duration: 3, delay: idx * 0.3, repeat: Infinity, ease: "easeInOut" }}
          >
            <circle cx={pt.x} cy={pt.y} r="10" fill={pt.c} fillOpacity="0.16" stroke={pt.c} strokeWidth="1.75" />
            <circle cx={pt.x} cy={pt.y} r="3.5" fill={pt.c} />
          </motion.g>
        ))}
        <rect x="30" y="34" width="64" height="14" rx="7" fill="rgb(var(--fg))" fillOpacity="0.08" />
        <rect x="30" y="54" width="42" height="8" rx="4" fill="rgb(var(--fg))" fillOpacity="0.05" />
      </svg>
    );
  }

  if (step === 2) {
    // 03 Create: layered UI blocks assembling cleanly
    return (
      <svg viewBox="0 0 180 180" fill="none" className="h-full w-full">
        <motion.rect
          x="28" y="36" width="124" height="108" rx="14"
          fill="rgb(var(--fg))" fillOpacity="0.04" stroke="rgb(var(--fg))" strokeOpacity="0.15" strokeWidth="1.5"
        />
        <motion.rect
          x="42" y="54" width="96" height="28" rx="8"
          fill="rgb(var(--cyan))" fillOpacity="0.16" stroke="rgb(var(--cyan))" strokeOpacity="0.5" strokeWidth="1.4"
          animate={{ y: [0, -3, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.rect
          x="42" y="92" width="44" height="36" rx="8"
          fill="rgb(var(--mint))" fillOpacity="0.16" stroke="rgb(var(--mint))" strokeOpacity="0.5" strokeWidth="1.4"
          animate={{ y: [0, 3, 0] }}
          transition={{ duration: 4, delay: 0.4, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.rect
          x="94" y="92" width="44" height="36" rx="8"
          fill="rgb(var(--orange))" fillOpacity="0.18" stroke="rgb(var(--orange))" strokeOpacity="0.55" strokeWidth="1.4"
          animate={{ y: [0, -3, 0] }}
          transition={{ duration: 4, delay: 0.8, repeat: Infinity, ease: "easeInOut" }}
        />
      </svg>
    );
  }

  if (step === 3) {
    // 04 Launch: upward launch trajectory & pulse ring
    return (
      <svg viewBox="0 0 180 180" fill="none" className="h-full w-full">
        <motion.circle
          cx="90" cy="90" r="60"
          stroke="rgb(var(--orange))" strokeOpacity="0.22" strokeWidth="1.5"
          animate={{ scale: [0.88, 1.08, 0.88], opacity: [0.2, 0.6, 0.2] }}
          transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformOrigin: "90px 90px" }}
        />
        <circle cx="90" cy="90" r="40" stroke="rgb(var(--cyan))" strokeOpacity="0.35" strokeWidth="1.5" />
        <motion.g
          animate={{ y: [4, -6, 4] }}
          transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
        >
          <path
            d="M90 42 L112 88 L96 84 L96 122 L84 122 L84 84 L68 88 Z"
            fill="rgb(var(--mint))" fillOpacity="0.22" stroke="rgb(var(--mint))" strokeWidth="1.75" strokeLinejoin="round"
          />
          <circle cx="90" cy="134" r="5" fill="rgb(var(--orange))" />
        </motion.g>
      </svg>
    );
  }

  // 05 Improve: ascending growth bars + continuous optimization arc
  return (
    <svg viewBox="0 0 180 180" fill="none" className="h-full w-full">
      {[
        { x: 36, h: 36, c: "rgb(var(--mint))", d: 0 },
        { x: 64, h: 54, c: "rgb(var(--cyan))", d: 0.2 },
        { x: 92, h: 74, c: "rgb(var(--mint))", d: 0.4 },
        { x: 120, h: 96, c: "rgb(var(--orange))", d: 0.6 },
      ].map((b, idx) => (
        <motion.rect
          key={idx}
          x={b.x}
          y={140 - b.h}
          width="20"
          height={b.h}
          rx="6"
          fill={b.c}
          fillOpacity="0.22"
          stroke={b.c}
          strokeWidth="1.5"
          animate={{ scaleY: [0.92, 1.04, 0.92] }}
          transition={{ duration: 3.2, delay: b.d, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformOrigin: `${b.x + 10}px 140px` }}
        />
      ))}
      <motion.path
        d="M34 94 C 68 86, 98 64, 134 34"
        stroke="rgb(var(--orange))"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeDasharray="160"
        animate={{ strokeDashoffset: [160, 0] }}
        transition={{ duration: 2.4, repeat: Infinity, repeatDelay: 1.2, ease: "easeOut" }}
      />
      <circle cx="134" cy="34" r="4.5" fill="rgb(var(--orange))" />
    </svg>
  );
}
