"use client";

import { useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowRight, Compass, FileText, Layers, Rocket, TrendingUp } from "lucide-react";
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
 * Our process — Awwwards-inspired kinetic editorial showcase.
 *  Desktop: pinned 3D-perspective stage deck with odometer counter, mouse-tilt specular monolith,
 *           architectural crosshairs & continuous scroll-linked chapter scrubber.
 *  Mobile : editorial vertical timeline spine with animated stage chambers.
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
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 160, damping: 26, mass: 0.45 });

  useMotionValueEvent(scrollYProgress, "change", (p) =>
    setActive(Math.max(0, Math.min(PROCESS.length - 1, Math.floor(p * PROCESS.length * 0.999))))
  );

  const handleSelectStage = (index: number) => {
    setActive(index);
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const containerTop = window.scrollY + rect.top;
    const scrollable = el.offsetHeight - window.innerHeight;
    if (scrollable <= 0) return;
    const targetProgress = (index + 0.15) / PROCESS.length;
    window.scrollTo({
      top: containerTop + scrollable * Math.min(0.99, targetProgress),
      behavior: "smooth",
    });
  };

  return (
    <>
      {/* ---------- desktop: pinned Awwwards 3D kinetic stage ---------- */}
      <div ref={ref} className="relative hidden h-[320vh] lg:block">
        <div className="sticky top-0 flex h-svh flex-col justify-center overflow-hidden py-10">
          <div className="container-x relative">
            {/* Editorial top bar: heading on left, rolling odometer on right */}
            <div className="flex items-end justify-between gap-8">
              <div className="max-w-2xl">
                {showLabel && <p className="label">Our approach</p>}
                <Words text={heading} className={showLabel ? "h2 mt-4" : "h2"} />
              </div>

              {/* Rolling odometer counter */}
              <div className="flex items-baseline gap-2 font-mono select-none">
                <div className="relative h-14 w-16 overflow-hidden text-right text-5xl font-light tracking-tighter text-fg">
                  <AnimatePresence mode="popLayout" initial={false}>
                    <motion.span
                      key={active}
                      initial={{ y: "100%", opacity: 0, filter: "blur(6px)" }}
                      animate={{ y: "0%", opacity: 1, filter: "blur(0px)" }}
                      exit={{ y: "-100%", opacity: 0, filter: "blur(6px)" }}
                      transition={{ duration: 0.45, ease: EASE }}
                      className="block"
                    >
                      0{active + 1}
                    </motion.span>
                  </AnimatePresence>
                </div>
                <span className="text-sm tracking-[0.2em] text-fg/35">/ 0{PROCESS.length}</span>
              </div>
            </div>

            {/* Centerpiece: Giant kinetic watermark + compact 3D perspective stage deck */}
            <div className="relative mx-auto mt-8 max-w-4xl" style={{ perspective: "1400px" }}>
              {/* Monumental editorial watermark numeral */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -left-10 -top-10 z-0 select-none font-mono text-[clamp(8rem,14vw,13rem)] font-bold leading-none tracking-tighter text-fg/[0.03]"
              >
                <AnimatePresence mode="wait">
                  <motion.span
                    key={active}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -24 }}
                    transition={{ duration: 0.5, ease: EASE }}
                    className="block"
                  >
                    0{active + 1}
                  </motion.span>
                </AnimatePresence>
              </div>

              {/* 3D Stacked Deck */}
              <div className="relative z-10 h-[335px] xl:h-[355px]">
                {PROCESS.map((stage, i) => {
                  const offset = i - active;
                  // Show active card, up to 2 upcoming cards behind it, and 1 previous card receding
                  const isVisible = offset >= -1 && offset <= 2;
                  if (!isVisible) return null;

                  return (
                    <DeckCard
                      key={stage.title}
                      stage={stage}
                      index={i}
                      offset={offset}
                      isActive={i === active}
                      onSelect={() => handleSelectStage(i)}
                      onNext={() => handleSelectStage((i + 1) % PROCESS.length)}
                    />
                  );
                })}
              </div>
            </div>

            {/* Bottom architectural chapter scrubber */}
            <div className="mx-auto mt-10 grid max-w-4xl grid-cols-5 gap-4">
              {PROCESS.map((p, i) => (
                <ScrubberSegment
                  key={p.title}
                  index={i}
                  title={p.title}
                  active={active}
                  progress={smoothProgress}
                  onClick={() => handleSelectStage(i)}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ---------- mobile / tablet: editorial vertical timeline ---------- */}
      <div className="container-x lg:hidden">
        {showLabel && (
          <Reveal>
            <p className="label">Our approach</p>
          </Reveal>
        )}
        <Words text={heading} className={showLabel ? "h2 mt-6" : "h2"} />

        <div className="relative mt-10 pl-6 sm:pl-8">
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
    </>
  );
}

/** Scroll-linked continuous progress segment in the bottom architectural scrubber. */
function ScrubberSegment({
  index,
  title,
  active,
  progress,
  onClick,
}: {
  index: number;
  title: string;
  active: number;
  progress: ReturnType<typeof useSpring>;
  onClick: () => void;
}) {
  const start = index / PROCESS.length;
  const end = (index + 1) / PROCESS.length;
  const segmentScale = useTransform(progress, [start, end], [0, 1]);
  const isCurrent = index === active;
  const isDone = index < active;

  return (
    <button
      type="button"
      onClick={onClick}
      className="group relative pt-3 text-left transition-opacity duration-300"
    >
      {/* Hairline track */}
      <div className="relative h-[2px] w-full overflow-hidden rounded-full bg-fg/10">
        <motion.div
          className="h-full w-full origin-left bg-gradient-to-r from-mint via-sky to-[rgb(var(--orange))]"
          style={{ scaleX: segmentScale }}
        />
      </div>

      <div className="mt-3 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span
            className={cn(
              "font-mono text-[10px] transition-colors duration-300",
              isCurrent ? "text-[rgb(var(--orange))]" : isDone ? "text-mint/80" : "text-fg/35"
            )}
          >
            0{index + 1}
          </span>
          <span
            className={cn(
              "text-xs font-medium tracking-tight transition-colors duration-300 group-hover:text-fg",
              isCurrent ? "text-fg" : isDone ? "text-fg/75" : "text-fg/40"
            )}
          >
            {title}
          </span>
        </div>

        {isCurrent && (
          <motion.span
            layoutId="scrubber-active-dot"
            className="h-1.5 w-1.5 rounded-full bg-[rgb(var(--orange))] shadow-[0_0_8px_rgb(var(--orange))]"
            transition={{ type: "spring", stiffness: 360, damping: 28 }}
          />
        )}
      </div>
    </button>
  );
}

/** 3D-perspective stacked stage card with mouse-tilt physics, specular sheen & architectural chamber. */
function DeckCard({
  stage,
  index,
  offset,
  isActive,
  onSelect,
  onNext,
}: {
  stage: (typeof PROCESS)[number];
  index: number;
  offset: number;
  isActive: boolean;
  onSelect: () => void;
  onNext: () => void;
}) {
  const Icon = STAGE_ICONS[index];
  const glow = STAGE_GLOWS[index];

  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);
  const spotX = useMotionValue(-300);
  const spotY = useMotionValue(-300);

  const rotateX = useSpring(useTransform(mouseY, [0, 1], [3.5, -3.5]), { stiffness: 220, damping: 26 });
  const rotateY = useSpring(useTransform(mouseX, [0, 1], [-4, 4]), { stiffness: 220, damping: 26 });
  const sheen = useMotionTemplate`radial-gradient(420px circle at ${spotX}px ${spotY}px, rgb(var(--mint) / 0.14), transparent 72%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isActive) return;
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width);
    mouseY.set((e.clientY - rect.top) / rect.height);
    spotX.set(e.clientX - rect.left);
    spotY.set(e.clientY - rect.top);
  };

  const handleMouseLeave = () => {
    mouseX.set(0.5);
    mouseY.set(0.5);
    spotX.set(-300);
    spotY.set(-300);
  };

  // Depth & stacking transforms
  const y = offset < 0 ? -42 : offset * 20;
  const scale = offset < 0 ? 0.96 : 1 - offset * 0.045;
  const opacity = offset < 0 ? 0 : offset === 0 ? 1 : offset === 1 ? 0.52 : 0.24;
  const zIndex = offset < 0 ? 0 : 30 - offset * 10;

  return (
    <motion.div
      onClick={!isActive && offset > 0 ? onSelect : undefined}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={false}
      animate={{
        y,
        scale,
        opacity,
        filter: offset > 0 ? `blur(${offset * 1.5}px)` : "blur(0px)",
      }}
      transition={{ type: "spring", stiffness: 230, damping: 28, mass: 0.85 }}
      style={{
        zIndex,
        rotateX: isActive ? rotateX : 0,
        rotateY: isActive ? rotateY : 0,
        transformStyle: "preserve-3d",
      }}
      className={cn(
        "absolute inset-0 origin-top",
        !isActive && offset > 0 ? "cursor-pointer" : "pointer-events-auto",
        offset < 0 && "pointer-events-none"
      )}
    >
      <Glass
        strong
        className="group relative flex h-full flex-col justify-between overflow-hidden rounded-[2rem] border border-fg/14 bg-[rgb(var(--bg)/0.92)] shadow-[0_30px_80px_-25px_rgba(0,0,0,0.5)] backdrop-blur-2xl"
      >
        {/* Interactive specular sheen */}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{ background: sheen }}
        />

        {/* Ambient dual-tone stage glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full blur-3xl"
          style={{ background: glow.primary }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-28 left-1/3 h-72 w-72 rounded-full blur-3xl"
          style={{ background: glow.secondary }}
        />

        {/* Architectural top bar */}
        <div className="relative z-10 flex items-center justify-between border-b border-fg/10 px-8 py-4 font-mono text-[11px] uppercase tracking-[0.18em] text-fg/50">
          <span className="inline-flex items-center gap-2.5">
            <span className="inline-flex h-6 w-6 items-center justify-center rounded-lg border border-fg/15 bg-fg/[0.05] text-mint">
              <Icon className="h-3.5 w-3.5" strokeWidth={1.7} />
            </span>
            Phase 0{index + 1}
          </span>
          <span className="inline-flex items-center gap-2 text-fg/75">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[rgb(var(--orange))] opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[rgb(var(--orange))]" />
            </span>
            {stage.title}
          </span>
        </div>

        {/* Main split stage (hidden on background cards so text never bleeds through) */}
        <div
          className={cn(
            "relative z-10 grid flex-1 items-center gap-8 px-8 py-6 transition-opacity duration-300 sm:grid-cols-12 sm:px-10",
            isActive ? "opacity-100" : "opacity-0"
          )}
        >
          <div className="sm:col-span-7">
            <h3 className="text-[clamp(2rem,3.1vw,2.75rem)] font-medium leading-[1.06] tracking-[-0.04em]">
              {stage.title}
            </h3>
            <p className="mt-3.5 max-w-md text-base leading-relaxed text-fg/75">
              {stage.text}
            </p>

            {isActive && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onNext();
                }}
                className="group/next mt-6 inline-flex items-center gap-2.5 rounded-full border border-fg/15 bg-fg/[0.05] px-4 py-2 font-mono text-[11px] uppercase tracking-[0.16em] text-fg/80 transition-all duration-300 hover:border-mint/45 hover:bg-mint/10 hover:text-fg"
              >
                <span>
                  {index < PROCESS.length - 1
                    ? `Next: ${PROCESS[index + 1].title}`
                    : `Back to ${PROCESS[0].title}`}
                </span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover/next:translate-x-1" />
              </button>
            )}
          </div>

          {/* Right: Architectural kinetic chamber with corner crosshairs */}
          <div className="flex items-center justify-center sm:col-span-5">
            <div className="relative grid h-48 w-48 place-items-center overflow-hidden rounded-3xl border border-fg/12 bg-fg/[0.035] p-4 shadow-[inset_0_1px_1px_rgb(255_255_255/0.08)] backdrop-blur-md xl:h-52 xl:w-52">
              {/* Architectural corner ticks */}
              <span aria-hidden="true" className="pointer-events-none absolute left-2.5 top-2.5 h-2.5 w-2.5 border-l border-t border-fg/30" />
              <span aria-hidden="true" className="pointer-events-none absolute right-2.5 top-2.5 h-2.5 w-2.5 border-r border-t border-fg/30" />
              <span aria-hidden="true" className="pointer-events-none absolute bottom-2.5 left-2.5 h-2.5 w-2.5 border-b border-l border-fg/30" />
              <span aria-hidden="true" className="pointer-events-none absolute bottom-2.5 right-2.5 h-2.5 w-2.5 border-b border-r border-fg/30" />

              {/* Dot matrix texture */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-35"
                style={{
                  backgroundImage: "radial-gradient(rgb(var(--fg) / 0.16) 1px, transparent 1px)",
                  backgroundSize: "14px 14px",
                }}
              />

              <StageIllustration step={index} />
            </div>
          </div>
        </div>
      </Glass>
    </motion.div>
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
