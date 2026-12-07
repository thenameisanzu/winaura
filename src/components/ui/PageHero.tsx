"use client";

import { motion } from "framer-motion";
import { Reveal } from "./Reveal";
import { Words } from "./Words";

/** Hero for inner pages. Includes brand-matched animated vector aura & curves. */
export function PageHero({
  eyebrow,
  title,
  text,
  children,
  aside,
}: {
  eyebrow: string;
  title: string;
  text?: string;
  children?: React.ReactNode;
  aside?: React.ReactNode;
}) {
  return (
    <section className="relative overflow-x-clip pb-14 pt-36 sm:pb-20 sm:pt-44 lg:pt-52">
      {/* Brand-matched animated vector backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        <div
          className="absolute inset-0 opacity-45 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_35%,#000_20%,transparent_100%)]"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgb(var(--fg) / 0.045) 1px, transparent 1px), linear-gradient(to bottom, rgb(var(--fg) / 0.045) 1px, transparent 1px)",
            backgroundSize: "52px 52px",
          }}
        />
        <div className="animate-drift absolute right-[12%] top-12 h-64 w-80 rounded-full bg-sky/15 blur-[100px]" />
        <div className="animate-drift-slow absolute left-[15%] top-28 h-56 w-72 rounded-full bg-[rgb(var(--orange))]/10 blur-[100px]" />

        <svg
          viewBox="0 0 1440 420"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
          className="absolute inset-0 h-full w-full opacity-75"
        >
          <path
            d="M-60 310 C 320 210, 620 340, 980 200 C 1200 115, 1340 150, 1500 95"
            stroke="rgb(var(--cyan))"
            strokeOpacity="0.2"
            strokeWidth="1.4"
          />
          <motion.path
            d="M-60 310 C 320 210, 620 340, 980 200 C 1200 115, 1340 150, 1500 95"
            stroke="rgb(var(--mint))"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeDasharray="90 1600"
            animate={{ strokeDashoffset: [1690, 0] }}
            transition={{ duration: 7.5, repeat: Infinity, ease: "linear" }}
            opacity="0.65"
          />
          <motion.path
            d="M-40 350 C 340 250, 650 370, 1010 240 C 1220 165, 1360 190, 1520 135"
            stroke="rgb(var(--orange))"
            strokeWidth="2"
            strokeLinecap="round"
            strokeDasharray="75 1600"
            animate={{ strokeDashoffset: [0, 1675] }}
            transition={{ duration: 9, repeat: Infinity, ease: "linear" }}
            opacity="0.55"
          />
        </svg>
      </div>

      <div className={`container-x relative z-10 grid items-center gap-12 ${aside ? "lg:grid-cols-12" : ""}`}>
        <div className={aside ? "lg:col-span-7" : "max-w-5xl"}>
          <Reveal y={10}><p className="label">{eyebrow}</p></Reveal>
          <Words as="h1" immediate delay={0.1} text={title} className={`h1 mt-7 ${aside ? "lg:!text-[clamp(2.4rem,4.2vw,4rem)]" : ""}`} />
          {text && (
            <Reveal delay={0.35}><p className="lead mt-8 max-w-2xl">{text}</p></Reveal>
          )}
          {children && <Reveal delay={0.5}><div className="mt-10">{children}</div></Reveal>}
        </div>
        {aside && <Reveal delay={0.3} className="lg:col-span-5">{aside}</Reveal>}
      </div>
    </section>
  );
}
