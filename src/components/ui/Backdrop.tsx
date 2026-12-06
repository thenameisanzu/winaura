/**
 * Fixed page-wide backdrop. Liquid-glass only reads as glass when there is
 * something luminous behind it, so this layer supplies soft coloured light,
 * a faint dot grid and grain. Gradients are pre-baked (no blur filters) and
 * only transform-animated, so it stays cheap on phones.
 */
export function Backdrop() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-bg">
      <div
        className="absolute -left-[20%] -top-[25%] h-[85vmax] w-[85vmax] animate-drift"
        style={{ background: "radial-gradient(closest-side, rgb(var(--cyan) / .11), transparent)" }}
      />
      <div
        className="absolute -right-[25%] top-[18%] h-[90vmax] w-[90vmax] animate-drift-slow"
        style={{ background: "radial-gradient(closest-side, rgb(var(--violet) / .20), transparent)" }}
      />
      <div
        className="absolute -bottom-[35%] left-[10%] h-[80vmax] w-[80vmax] animate-drift [animation-delay:-12s]"
        style={{ background: "radial-gradient(closest-side, rgb(var(--orange) / .045), transparent)" }}
      />
      {/* dot grid, fading toward the edges */}
      <div
        className="absolute inset-0 opacity-[.55]"
        style={{
          backgroundImage: "radial-gradient(rgb(var(--ink) / .09) 1px, transparent 1px)",
          backgroundSize: "34px 34px",
          maskImage: "radial-gradient(ellipse 80% 60% at 50% 30%, #000 10%, transparent 75%)",
          WebkitMaskImage: "radial-gradient(ellipse 80% 60% at 50% 30%, #000 10%, transparent 75%)",
        }}
      />
      <div className="grain absolute inset-0" />
    </div>
  );
}
