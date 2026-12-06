/** Three floating pages – an e-book / EPUB reading stack. */
export function PublishingVisual() {
  const page = (rot: string, x: string, delay: string, z: string, accent = false) => (
    // outer div = position/rotation, inner div = floating animation (they must not share `transform`)
    <div
      className={`absolute left-1/2 top-1/2 h-[78%] w-[40%] min-w-[96px] ${z}`}
      style={{ transform: `translate(-50%,-50%) translateX(${x}) rotate(${rot})` }}
    >
    <div
      className="relative h-full w-full animate-bob rounded-xl border border-white/15 bg-gradient-to-b from-white/[0.14] to-white/[0.04] p-3 shadow-xl backdrop-blur-sm"
      style={{ animationDelay: delay }}
    >
      {accent && <div className="mb-2 h-1 w-1/3 rounded bg-mint" />}
      <div className="mb-2 h-2 w-[75%] rounded bg-white/70" />
      {[90, 82, 88, 60, 86, 78, 50].map((w, i) => <div key={i} className="mb-1.5 h-1 rounded bg-white/15" style={{ width: `${w}%` }} />)}
      {accent && <div className="absolute -top-px right-4 h-6 w-3 rounded-b bg-mint/90" />}
    </div>
    </div>
  );
  return (
    <div className="absolute inset-0">
      {page("-9deg", "-46%", "-1s", "z-0")}
      {page("8deg", "46%", "-2.5s", "z-0")}
      {page("0deg", "0%", "0s", "z-10", true)}
    </div>
  );
}
