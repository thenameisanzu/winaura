import Image from "next/image";
import Link from "next/link";

/**
 * Approved Winaura Technologies logo mark and wordmark.
 */
export function LogoMark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <span className={`inline-flex shrink-0 items-center justify-center overflow-hidden rounded-[12px] bg-[#ffffff] p-1 ring-1 ring-white/15 ${className}`}>
      <Image src="/logo-mark.png" alt="" width={64} height={64} className="h-full w-full object-contain" aria-hidden />
    </span>
  );
}

export function Logo({ className, showText = true }: { className?: string; showText?: boolean }) {
  return (
    <Link href="/" aria-label="Winaura Technologies – home" className={`group flex items-center gap-2.5 ${className ?? ""}`}>
      <LogoMark className="h-10 w-10 rounded-[14px] p-1.5 transition-transform duration-700 group-hover:scale-105" />
      {showText && (
        <span className="leading-none">
          <span className="block text-[1.12rem] font-semibold tracking-[-0.03em]">WinAura</span>
          <span className="mt-[3px] block font-mono text-[8.5px] uppercase tracking-[0.28em] text-fg/55">technologies</span>
        </span>
      )}
    </Link>
  );
}
