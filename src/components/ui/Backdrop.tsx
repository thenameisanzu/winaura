"use client";

import { motion } from "framer-motion";

const PARTICLES = [
  { x: "8%", y: "14%", s: 3.5, c: "var(--mint)", d: 9, delay: 0 },
  { x: "18%", y: "42%", s: 3, c: "var(--cyan)", d: 12, delay: 1.2 },
  { x: "26%", y: "78%", s: 4, c: "var(--orange)", d: 11, delay: 0.4 },
  { x: "34%", y: "24%", s: 2.5, c: "var(--mint)", d: 14, delay: 2.1 },
  { x: "42%", y: "62%", s: 3.5, c: "var(--cyan)", d: 10, delay: 1.5 },
  { x: "52%", y: "18%", s: 3, c: "var(--orange)", d: 13, delay: 0.8 },
  { x: "58%", y: "84%", s: 3.5, c: "var(--mint)", d: 11, delay: 2.4 },
  { x: "66%", y: "36%", s: 4, c: "var(--cyan)", d: 9.5, delay: 0.3 },
  { x: "74%", y: "68%", s: 3, c: "var(--orange)", d: 12.5, delay: 1.7 },
  { x: "82%", y: "22%", s: 3.5, c: "var(--mint)", d: 10.5, delay: 0.9 },
  { x: "89%", y: "52%", s: 2.5, c: "var(--cyan)", d: 13.5, delay: 2.0 },
  { x: "93%", y: "80%", s: 4, c: "var(--orange)", d: 11.5, delay: 0.6 },
  { x: "12%", y: "66%", s: 3, c: "var(--cyan)", d: 12, delay: 1.9 },
  { x: "47%", y: "44%", s: 2.5, c: "var(--mint)", d: 14, delay: 0.2 },
  { x: "71%", y: "12%", s: 3.5, c: "var(--orange)", d: 10, delay: 1.1 },
  { x: "22%", y: "90%", s: 3, c: "var(--mint)", d: 11, delay: 2.6 },
] as const;

/**
 * Fixed page-wide backdrop for both Dark Mode and Light Mode.
 * Sits at z-0 above body background (while main/header/footer sit at z-10+)
 * so the architectural grid lines, dot texture, diagonal mesh, aura blooms,
 * and floating particles are clearly visible in all empty areas.
 */
export function Backdrop() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {/* Ambient radial color blooms */}
      <div
        className="absolute -left-[18%] -top-[22%] h-[85vmax] w-[85vmax] animate-drift"
        style={{ background: "radial-gradient(closest-side, rgb(var(--cyan) / .18), transparent)" }}
      />
      <div
        className="absolute -right-[22%] top-[16%] h-[90vmax] w-[90vmax] animate-drift-slow"
        style={{ background: "radial-gradient(closest-side, rgb(var(--violet) / .24), transparent)" }}
      />
      <div
        className="absolute -bottom-[30%] left-[12%] h-[80vmax] w-[80vmax] animate-drift [animation-delay:-12s]"
        style={{ background: "radial-gradient(closest-side, rgb(var(--orange) / .12), transparent)" }}
      />

      {/* Full-viewport architectural grid lines (subtle, refined visibility) */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgb(var(--fg) / 0.032) 1px, transparent 1px), linear-gradient(to bottom, rgb(var(--fg) / 0.032) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      />

      {/* Secondary finer sub-grid + dot intersections */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: "radial-gradient(rgb(var(--cyan) / 0.075) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />

      {/* Fine diagonal woven texture */}
      <div
        className="absolute inset-0 opacity-25"
        style={{
          backgroundImage:
            "repeating-linear-gradient(135deg, rgb(var(--fg) / 0.02) 0px, rgb(var(--fg) / 0.02) 1px, transparent 1px, transparent 16px)",
        }}
      />

      {/* Gently drifting luminous brand particles */}
      {PARTICLES.map((p, idx) => (
        <motion.span
          key={idx}
          className="absolute rounded-full"
          style={{
            left: p.x,
            top: p.y,
            width: p.s,
            height: p.s,
            backgroundColor: `rgb(${p.c})`,
            boxShadow: `0 0 ${p.s * 3}px rgb(${p.c} / 0.45)`,
          }}
          animate={{
            y: [0, -24, 0],
            x: [0, idx % 2 === 0 ? 10 : -10, 0],
            opacity: [0.2, 0.55, 0.2],
          }}
          transition={{
            duration: p.d,
            delay: p.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* Subtle surface grain */}
      <div className="grain absolute inset-0" />
    </div>
  );
}
