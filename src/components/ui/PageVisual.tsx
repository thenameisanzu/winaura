"use client";

import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import {
  BookOpen,
  Code2,
  Compass,
  Cpu,
  Globe,
  Layers,
  Megaphone,
  MessageCircle,
  PenTool,
  Search,
  Send,
  Sparkles,
} from "lucide-react";

/**
 * Pure-visual (no text), theme-adaptive animated Liquid-Glass & Vector artwork
 * tailored to each main section/page.
 */
export function PageVisual() {
  const pathname = usePathname();

  return (
    <div
      aria-hidden="true"
      className="glass glass-strong relative mx-auto flex aspect-[4/3] w-full max-w-[440px] items-center justify-center overflow-hidden rounded-[2rem] p-6"
    >
      {/* Ambient dual-tone glow inside the glass frame */}
      <motion.div
        animate={{ opacity: [0.4, 0.75, 0.4], scale: [0.95, 1.08, 0.95] }}
        transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -left-12 -top-12 h-56 w-56 rounded-full bg-sky/20 blur-3xl"
      />
      <motion.div
        animate={{ opacity: [0.35, 0.7, 0.35], scale: [1.05, 0.94, 1.05] }}
        transition={{ duration: 7.5, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -bottom-12 -right-12 h-56 w-56 rounded-full bg-[rgb(var(--orange))]/20 blur-3xl"
      />

      {/* Subtle inner grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-45 [mask-image:radial-gradient(circle_at_50%_50%,#000_30%,transparent_85%)]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgb(var(--fg) / 0.06) 1px, transparent 1px), linear-gradient(to bottom, rgb(var(--fg) / 0.06) 1px, transparent 1px)",
          backgroundSize: "36px 36px",
        }}
      />

      <div className="relative z-10 h-full w-full">
        {renderScene(pathname)}
      </div>
    </div>
  );
}

function renderScene(pathname: string) {
  // 1. ABOUT: Interlocking Technology · Creativity · Partnership rings
  if (pathname.startsWith("/about")) {
    return (
      <div className="relative grid h-full w-full place-items-center">
        <svg viewBox="0 0 320 240" fill="none" className="h-full w-full">
          <motion.circle
            cx="125" cy="115" r="56"
            stroke="rgb(var(--cyan))" strokeWidth="2" strokeOpacity="0.65"
            fill="rgb(var(--cyan))" fillOpacity="0.08"
            animate={{ x: [0, 6, 0], y: [0, -4, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.circle
            cx="195" cy="115" r="56"
            stroke="rgb(var(--orange))" strokeWidth="2" strokeOpacity="0.65"
            fill="rgb(var(--orange))" fillOpacity="0.08"
            animate={{ x: [0, -6, 0], y: [0, 4, 0] }}
            transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.circle
            cx="160" cy="150" r="52"
            stroke="rgb(var(--mint))" strokeWidth="2" strokeOpacity="0.65"
            fill="rgb(var(--mint))" fillOpacity="0.08"
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.polygon
            points="160,96 184,120 160,144 136,120"
            fill="rgb(var(--fg))" fillOpacity="0.12"
            stroke="rgb(var(--fg))" strokeOpacity="0.4" strokeWidth="1.5"
            animate={{ rotate: [0, 90, 0] }}
            transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
            style={{ transformOrigin: "160px 120px" }}
          />
        </svg>
        <motion.div
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          className="glass absolute left-5 top-5 grid h-11 w-11 place-items-center rounded-2xl text-sky"
        >
          <Cpu className="h-5 w-5" />
        </motion.div>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 5.5, delay: 0.6, repeat: Infinity, ease: "easeInOut" }}
          className="glass absolute bottom-5 right-5 grid h-11 w-11 place-items-center rounded-2xl text-[rgb(var(--orange))]"
        >
          <Compass className="h-5 w-5" />
        </motion.div>
      </div>
    );
  }

  // 2. SERVICES: 6-node orbiting service constellation
  if (pathname.startsWith("/services")) {
    const icons = [
      { Icon: Code2, x: "18%", y: "22%", c: "text-sky" },
      { Icon: Megaphone, x: "78%", y: "22%", c: "text-[rgb(var(--orange))]" },
      { Icon: Search, x: "12%", y: "54%", c: "text-mint" },
      { Icon: PenTool, x: "84%", y: "54%", c: "text-sky" },
      { Icon: BookOpen, x: "24%", y: "82%", c: "text-[rgb(var(--orange))]" },
      { Icon: Sparkles, x: "72%", y: "82%", c: "text-mint" },
    ];
    return (
      <div className="relative grid h-full w-full place-items-center">
        <svg viewBox="0 0 320 240" fill="none" className="h-full w-full">
          <motion.circle
            cx="160" cy="120" r="78"
            stroke="rgb(var(--cyan))" strokeOpacity="0.28" strokeWidth="1.5" strokeDasharray="6 8"
            animate={{ rotate: 360 }}
            transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
            style={{ transformOrigin: "160px 120px" }}
          />
          <circle cx="160" cy="120" r="42" stroke="rgb(var(--orange))" strokeOpacity="0.3" strokeWidth="1.4" />
          <motion.polygon
            points="160,86 190,104 190,136 160,154 130,136 130,104"
            fill="rgb(var(--mint))" fillOpacity="0.16"
            stroke="rgb(var(--mint))" strokeWidth="1.6"
            animate={{ scale: [0.95, 1.05, 0.95] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
            style={{ transformOrigin: "160px 120px" }}
          />
        </svg>
        {icons.map(({ Icon, x, y, c }, i) => (
          <motion.div
            key={i}
            style={{ left: x, top: y }}
            animate={{ y: [0, i % 2 === 0 ? -6 : 6, 0] }}
            transition={{ duration: 4.5 + i * 0.4, repeat: Infinity, ease: "easeInOut" }}
            className={`glass absolute grid h-10 w-10 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-2xl ${c}`}
          >
            <Icon className="h-4 w-4" />
          </motion.div>
        ))}
      </div>
    );
  }

  // 3. PACKAGES: 3 ascending liquid-glass tier planes
  if (pathname.startsWith("/packages")) {
    return (
      <div className="relative flex h-full w-full items-end justify-center gap-4 pb-6 pt-8">
        {[
          { h: "h-28", c: "border-mint/35", glow: "bg-mint/20", d: 0 },
          { h: "h-40", c: "border-sky/45", glow: "bg-sky/25", d: 0.3 },
          { h: "h-52", c: "border-[rgb(var(--orange))]/45", glow: "bg-[rgb(var(--orange))]/20", d: 0.6 },
        ].map((tier, idx) => (
          <motion.div
            key={idx}
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 4.5, delay: tier.d, repeat: Infinity, ease: "easeInOut" }}
            className={`glass relative flex w-20 flex-col items-center justify-between rounded-2xl border p-3 ${tier.h} ${tier.c}`}
          >
            <span className={`h-3 w-3 rounded-full ${tier.glow} ring-2 ring-fg/20`} />
            <div className="w-full space-y-1.5">
              <div className="h-1.5 w-full rounded-full bg-fg/20" />
              <div className="h-1.5 w-2/3 rounded-full bg-fg/10" />
            </div>
          </motion.div>
        ))}
      </div>
    );
  }

  // 4. EXPERTISE: Neural core + orbital tech circuit
  if (pathname.startsWith("/expertise")) {
    return (
      <div className="relative grid h-full w-full place-items-center">
        <svg viewBox="0 0 320 240" fill="none" className="h-full w-full">
          <motion.circle
            cx="160" cy="120" r="84"
            stroke="rgb(var(--cyan))" strokeOpacity="0.25" strokeWidth="1.4" strokeDasharray="4 8"
            animate={{ rotate: 360 }}
            transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
            style={{ transformOrigin: "160px 120px" }}
          />
          <motion.circle
            cx="160" cy="120" r="56"
            stroke="rgb(var(--orange))" strokeOpacity="0.35" strokeWidth="1.6" strokeDasharray="16 10"
            animate={{ rotate: -360 }}
            transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
            style={{ transformOrigin: "160px 120px" }}
          />
          <path d="M40 120 H110 M210 120 H280 M160 24 V70 M160 170 V216" stroke="rgb(var(--mint))" strokeOpacity="0.3" strokeWidth="1.5" />
          <motion.rect
            x="132" y="92" width="56" height="56" rx="16"
            fill="rgb(var(--cyan))" fillOpacity="0.16"
            stroke="rgb(var(--mint))" strokeWidth="1.8"
            animate={{ scale: [0.96, 1.05, 0.96] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            style={{ transformOrigin: "160px 120px" }}
          />
        </svg>
        <div className="glass absolute grid h-11 w-11 place-items-center rounded-2xl text-sky">
          <Sparkles className="h-5 w-5" />
        </div>
      </div>
    );
  }

  // 5. INSIGHTS: Floating glass editorial sheets + pulse wave
  if (pathname.startsWith("/insights")) {
    return (
      <div className="relative grid h-full w-full place-items-center">
        {[
          { rot: -10, x: -26, y: 8, delay: 0 },
          { rot: 0, x: 0, y: -4, delay: 0.3 },
          { rot: 10, x: 26, y: 10, delay: 0.6 },
        ].map((card, i) => (
          <motion.div
            key={i}
            style={{ x: card.x, rotate: card.rot }}
            animate={{ y: [card.y, card.y - 10, card.y] }}
            transition={{ duration: 5, delay: card.delay, repeat: Infinity, ease: "easeInOut" }}
            className="glass absolute flex h-44 w-32 flex-col justify-between rounded-2xl p-3.5"
          >
            <div className="h-14 w-full rounded-xl bg-gradient-to-br from-sky/25 via-mint/15 to-[rgb(var(--orange))]/25" />
            <div className="space-y-2">
              <div className="h-2 w-full rounded-full bg-fg/20" />
              <div className="h-2 w-4/5 rounded-full bg-fg/15" />
              <div className="h-2 w-3/5 rounded-full bg-fg/10" />
            </div>
          </motion.div>
        ))}
      </div>
    );
  }

  // 6. FAQ: Dual dialogue glass spheres + signal bridge
  if (pathname.startsWith("/faq")) {
    return (
      <div className="relative grid h-full w-full place-items-center">
        <svg viewBox="0 0 320 240" fill="none" className="h-full w-full">
          <motion.path
            d="M86 120 C 125 82, 195 158, 234 120"
            stroke="rgb(var(--cyan))" strokeWidth="2" strokeDasharray="6 6"
            animate={{ strokeDashoffset: [24, 0] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "linear" }}
          />
          <circle cx="160" cy="120" r="22" fill="rgb(var(--orange))" fillOpacity="0.16" stroke="rgb(var(--orange))" strokeWidth="1.6" />
        </svg>
        <motion.div
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
          className="glass absolute left-10 top-16 grid h-16 w-16 place-items-center rounded-3xl text-sky"
        >
          <MessageCircle className="h-7 w-7" />
        </motion.div>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 4.5, delay: 0.7, repeat: Infinity, ease: "easeInOut" }}
          className="glass absolute bottom-16 right-10 grid h-16 w-16 place-items-center rounded-3xl text-[rgb(var(--orange))]"
        >
          <Sparkles className="h-7 w-7" />
        </motion.div>
      </div>
    );
  }

  // 7. CONTACT: Expanding global signal ripples + glass send node
  if (pathname.startsWith("/contact")) {
    return (
      <div className="relative grid h-full w-full place-items-center">
        <svg viewBox="0 0 320 240" fill="none" className="h-full w-full">
          {[42, 68, 94].map((r, i) => (
            <motion.circle
              key={r}
              cx="160" cy="120" r={r}
              stroke={i === 1 ? "rgb(var(--orange))" : "rgb(var(--cyan))"}
              strokeWidth="1.5"
              animate={{ scale: [0.92, 1.08, 0.92], opacity: [0.18, 0.55, 0.18] }}
              transition={{ duration: 4.2, delay: i * 0.5, repeat: Infinity, ease: "easeInOut" }}
              style={{ transformOrigin: "160px 120px" }}
            />
          ))}
        </svg>
        <motion.div
          animate={{ y: [0, -6, 0], rotate: [-4, 4, -4] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
          className="glass absolute grid h-16 w-16 place-items-center rounded-full text-mint shadow-lg"
        >
          <Send className="h-7 w-7" />
        </motion.div>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
          className="glass absolute right-8 top-8 grid h-10 w-10 place-items-center rounded-full text-sky"
        >
          <Globe className="h-4 w-4" />
        </motion.div>
      </div>
    );
  }

  // 8. DEFAULT (Work / Approach / Other): Layered glass prism & orbital arc
  return (
    <div className="relative grid h-full w-full place-items-center">
      <svg viewBox="0 0 320 240" fill="none" className="h-full w-full">
        <motion.circle
          cx="160" cy="120" r="76"
          stroke="rgb(var(--mint))" strokeOpacity="0.3" strokeWidth="1.5" strokeDasharray="6 8"
          animate={{ rotate: 360 }}
          transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
          style={{ transformOrigin: "160px 120px" }}
        />
        <motion.polygon
          points="160,64 210,120 160,176 110,120"
          fill="rgb(var(--cyan))" fillOpacity="0.14"
          stroke="rgb(var(--orange))" strokeWidth="1.7"
          animate={{ scale: [0.95, 1.05, 0.95] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformOrigin: "160px 120px" }}
        />
      </svg>
      <div className="glass absolute grid h-12 w-12 place-items-center rounded-2xl text-mint">
        <Layers className="h-6 w-6" />
      </div>
    </div>
  );
}
