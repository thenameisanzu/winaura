import { LogoMark } from "@/components/layout/Logo";

/** Identity system: type specimen, palette, logo construction grid. */
export function BrandVisual() {
  return (
    <div className="absolute inset-0 grid grid-cols-2 gap-3 p-5 sm:p-6">
      {/* logo construction */}
      <div className="inner relative grid place-items-center overflow-hidden bg-bg/40">
        <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" fill="none" stroke="white" strokeOpacity=".16">
          <circle cx="50" cy="50" r="34" /><circle cx="50" cy="50" r="20" />
          <path d="M50 8v84M8 50h84" strokeDasharray="2 3" />
        </svg>
        <LogoMark className="relative h-14 w-14 animate-bob" />
      </div>
      <div className="grid grid-rows-[1fr_auto] gap-3">
        {/* type specimen */}
        <div className="inner grid place-items-center bg-bg/40">
          <span className="text-5xl font-semibold tracking-[-0.06em]">Aa</span>
        </div>
        {/* palette */}
        <div className="flex h-10 overflow-hidden rounded-xl border border-white/10">
          {["#ffffff", "rgb(79,242,192)", "rgb(56,189,248)", "rgb(124,108,255)", "#05080d"].map((c) => <i key={c} className="flex-1" style={{ background: c }} />)}
        </div>
      </div>
    </div>
  );
}
