import Image from "next/image";
import Link from "next/link";

/**
 * Approved Winaura Technologies logo mark and wordmark.
 */
export function LogoMark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <span className={`inline-flex shrink-0 items-center justify-center overflow-hidden rounded-[11px] bg-[#ffffff] p-1 shadow-sm ring-1 ring-white/20 [.light_&]:bg-transparent [.light_&]:shadow-none [.light_&]:ring-0 ${className}`}>
      <Image src="/logo-mark.png" alt="" width={256} height={256} unoptimized className="h-full w-full object-contain" aria-hidden />
    </span>
  );
}

export function Logo({ className, showText = true }: { className?: string; showText?: boolean }) {
  if (!showText) {
    return (
      <Link href="/" aria-label="Winaura Technologies – home" className={`group inline-flex items-center ${className ?? ""}`}>
        <LogoMark className="h-10 w-10 rounded-[12px] transition-transform duration-500 group-hover:scale-105" />
      </Link>
    );
  }

  return (
    <Link
      href="/"
      aria-label="Winaura Technologies – home"
      className={`group inline-flex shrink-0 items-center px-1 py-0.5 transition-transform duration-500 hover:scale-[1.03] sm:px-2 ${className ?? ""}`}
    >
      <Image
        src="/logo-full-dark.png"
        alt="WinAura Technologies"
        width={1744}
        height={338}
        priority
        unoptimized
        className="h-6 w-auto object-contain sm:h-10 [.light_&]:hidden"
      />
      <Image
        src="/logo-full.png"
        alt="WinAura Technologies"
        width={1744}
        height={338}
        priority
        unoptimized
        className="hidden h-6 w-auto object-contain sm:h-10 [.light_&]:block"
      />
    </Link>
  );
}
