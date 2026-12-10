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
      className={`group relative inline-flex shrink-0 items-center px-1 py-0.5 transition-transform duration-500 hover:scale-[1.03] sm:px-2 ${className ?? ""}`}
    >
      <div className="relative inline-flex items-center">
        <Image
          src="/logo-full-dark.png"
          alt="WinAura Technologies"
          width={640}
          height={152}
          priority
          unoptimized
          className="h-8 w-auto object-contain sm:h-11 [.light_&]:hidden"
        />
        <Image
          src="/logo-full.png"
          alt="WinAura Technologies"
          width={640}
          height={139}
          unoptimized
          className="hidden h-7 w-auto object-contain sm:h-10 [.light_&]:block"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-[2px] left-[43.2%] right-[1.2%] flex select-none justify-between font-sans text-[7.5px] font-bold uppercase leading-none text-[#cbd5e1] sm:bottom-[3px] sm:text-[10.5px] [.light_&]:text-[#243b55]"
        >
          {"TECHNOLOGIES".split("").map((ch, idx) => (
            <span key={idx}>{ch}</span>
          ))}
        </span>
      </div>
    </Link>
  );
}
