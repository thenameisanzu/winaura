"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

// three.js is heavy – load it only on the client, after first paint.
const HeroScene = dynamic(() => import("./HeroScene"), { ssr: false });

/** Static glass "W" used before WebGL loads, and for reduced-motion / no-WebGL devices. */
function GlassWFallback({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 300" className={className} fill="none" aria-hidden>
      <defs>
        <linearGradient id="fw" x1="40" y1="40" x2="360" y2="260" gradientUnits="userSpaceOnUse">
          <stop stopColor="#fff" stopOpacity=".95" />
          <stop offset=".55" stopColor="rgb(148,197,242)" stopOpacity=".85" />
          <stop offset="1" stopColor="rgb(86,146,204)" stopOpacity=".8" />
        </linearGradient>
        <filter id="fb" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="14" /></filter>
      </defs>
      <path d="M56 70l62 150 82-110 82 110 62-150" stroke="rgb(86,146,204)" strokeOpacity=".32" strokeWidth="46" strokeLinecap="round" strokeLinejoin="round" filter="url(#fb)" />
      <path d="M56 70l62 150 82-110 82 110 62-150" stroke="url(#fw)" strokeWidth="38" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M56 62l62 150 82-110 82 110 62-150" stroke="#fff" strokeOpacity=".55" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/**
 * Hero visual: fallback SVG → cross-fades to the live WebGL glass scene
 * once it has rendered its first frame. Rendering pauses off-screen.
 */
export function HeroVisual({ className }: { className?: string }) {
  const wrap = useRef<HTMLDivElement>(null);
  const [use3d, setUse3d] = useState(false);
  const [ready, setReady] = useState(false);
  const [visible, setVisible] = useState(true);
  const [mobile, setMobile] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let webgl = false;
    try { webgl = !!document.createElement("canvas").getContext("webgl2"); } catch { /* no webgl */ }
    setMobile(window.matchMedia("(max-width: 1023px)").matches);
    if (webgl && !reduced) setUse3d(true);
  }, []);

  // pause rendering when scrolled away (saves battery)
  useEffect(() => {
    if (!wrap.current) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0 });
    io.observe(wrap.current);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={wrap} className={cn("relative", className)}>
      <div className="absolute inset-0 grid place-items-center">
        <GlassWFallback className={cn("w-[88%] max-w-[560px] animate-bob transition-opacity duration-1000", ready && "opacity-0")} />
      </div>
      {use3d && (
        <div className={cn("absolute inset-0 transition-opacity duration-1000", ready ? "opacity-100" : "opacity-0")}>
          <HeroScene active={visible} mobile={mobile} onReady={() => setReady(true)} />
        </div>
      )}
    </div>
  );
}
