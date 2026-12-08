"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Cpu,
  FileCheck2,
  HelpCircle,
  Home,
  Info,
  Layers,
  LayoutGrid,
  Mail,
  Newspaper,
  Package,
  ShieldCheck,
  X,
} from "lucide-react";
import { MORE_NAV, SITE } from "@/data/site";
import { CallIcon, MailIcon, WhatsAppIcon } from "@/components/ui/ContactIcons";
import { cn, EASE } from "@/lib/utils";

const MORE_ICONS: Record<string, React.ComponentType<{ className?: string; strokeWidth?: number }>> = {
  "/packages": Package,
  "/expertise": Cpu,
  "/insights": Newspaper,
  "/contact": Mail,
  "/legal#privacy": ShieldCheck,
  "/legal#terms": FileCheck2,
};
// Bottom tabs on phones & tablets (hidden ≥ lg)
const TABS = [
  { label: "Home", href: "/", icon: Home },
  { label: "Services", href: "/services", icon: Layers },
  { label: "About", href: "/about", icon: Info },
  { label: "FAQ", href: "/faq", icon: HelpCircle },
];

/** Trigger subtle haptic vibration on supported mobile devices. */
function haptic(ms = 10) {
  try {
    if (typeof navigator !== "undefined" && "vibrate" in navigator) {
      navigator.vibrate(ms);
    }
  } catch {
    /* ignore */
  }
}

/**
 * Liquid-glass tab bar pinned to the bottom of the screen.
 * Supports horizontal finger sliding (scrubbing) across tabs with haptic feedback.
 * "More" opens a draggable bottom sheet holding every other page.
 */
export function MobileDock() {
  const pathname = usePathname();
  const router = useRouter();
  const [moreOpen, setMoreOpen] = useState(false);
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);
  const dockRef = useRef<HTMLUListElement>(null);
  const slidingRef = useRef(false);
  const startXRef = useRef(0);
  const lastIdxRef = useRef<number | null>(null);

  useEffect(() => setMoreOpen(false), [pathname]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(href + "/"));
  const moreActive = MORE_NAV.some((m) => isActive(m.href)) && !TABS.some((t) => isActive(t.href));

  const indexFromX = (clientX: number) => {
    const el = dockRef.current;
    if (!el) return null;
    const rect = el.getBoundingClientRect();
    const total = TABS.length + 1; // 4 tabs + "More"
    const rel = Math.max(0, Math.min(rect.width - 1, clientX - rect.left));
    return Math.min(total - 1, Math.floor((rel / rect.width) * total));
  };

  function onPointerDown(e: React.PointerEvent<HTMLUListElement>) {
    if (e.pointerType === "mouse") return;
    startXRef.current = e.clientX;
    slidingRef.current = false;
    lastIdxRef.current = indexFromX(e.clientX);
    haptic(8);
  }

  function onPointerMove(e: React.PointerEvent<HTMLUListElement>) {
    if (e.pointerType === "mouse") return;
    if (Math.abs(e.clientX - startXRef.current) > 10) {
      slidingRef.current = true;
    }
    if (!slidingRef.current) return;
    const idx = indexFromX(e.clientX);
    if (idx !== null && idx !== lastIdxRef.current) {
      lastIdxRef.current = idx;
      setHoverIdx(idx);
      haptic(10);
    }
  }

  function onPointerUp(e: React.PointerEvent<HTMLUListElement>) {
    if (e.pointerType === "mouse") return;
    if (slidingRef.current) {
      const idx = indexFromX(e.clientX);
      setHoverIdx(null);
      slidingRef.current = false;
      lastIdxRef.current = null;
      if (idx !== null) {
        haptic(14);
        if (idx < TABS.length) {
          router.push(TABS[idx].href);
        } else {
          setMoreOpen((o) => !o);
        }
      }
    } else {
      setHoverIdx(null);
      lastIdxRef.current = null;
    }
  }

  function onPointerCancel() {
    slidingRef.current = false;
    lastIdxRef.current = null;
    setHoverIdx(null);
  }

  return (
    <>
      {/* ---- More sheet ---- */}
      <AnimatePresence>
        {moreOpen && (
          <>
            <motion.button
              aria-label="Close menu"
              className="fixed inset-0 z-[80] touch-none bg-black/65 [.light_&]:bg-[#0b2036]/30 lg:hidden"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              onClick={() => { haptic(8); setMoreOpen(false); }}
            />
            <motion.div
              role="dialog" aria-modal="true" aria-label="More navigation"
              className="fixed inset-x-2 bottom-2 z-[90] max-h-[86dvh] overflow-y-auto overscroll-contain rounded-[2rem] border border-fg/12 bg-[rgb(var(--bg)/0.96)] px-6 pb-[calc(1.5rem+var(--safe-bottom))] pt-3 shadow-[0_-12px_48px_rgba(0,0,0,0.45)] backdrop-blur-md will-change-transform lg:hidden"
              initial={{ y: "105%" }} animate={{ y: 0 }} exit={{ y: "105%" }}
              transition={{ type: "spring", stiffness: 380, damping: 36, mass: 0.75 }}
              drag="y" dragConstraints={{ top: 0, bottom: 0 }} dragElastic={{ top: 0, bottom: 0.45 }}
              onDragEnd={(_, info) => { if (info.offset.y > 100 || info.velocity.y > 400) { haptic(10); setMoreOpen(false); } }}
            >
              <div className="mx-auto mb-5 h-1 w-10 rounded-full bg-white/30" />
              <div className="mb-3 flex items-center justify-between">
                <p className="label">Explore</p>
                <button onClick={() => { haptic(8); setMoreOpen(false); }} aria-label="Close" className="grid h-9 w-9 place-items-center rounded-full bg-white/10">
                  <X className="h-4 w-4" />
                </button>
              </div>
              <ul className="space-y-1.5 sm:grid sm:grid-cols-2 sm:gap-2 sm:space-y-0">
                {MORE_NAV.map((item) => {
                  const Icon = MORE_ICONS[item.href] ?? ArrowUpRight;
                  const active = isActive(item.href);
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={() => haptic(8)}
                        className={cn(
                          "group flex items-center justify-between rounded-2xl border border-transparent px-3 py-3 transition-all duration-300 hover:border-fg/10 hover:bg-fg/[0.04]",
                          active && "border-mint/30 bg-mint/10 text-mint"
                        )}
                      >
                        <span className="flex items-center gap-3.5">
                          <span
                            className={cn(
                              "grid h-9 w-9 shrink-0 place-items-center rounded-full border border-fg/10 bg-fg/[0.05] text-mint transition-transform duration-300 group-hover:scale-105",
                              active && "border-mint/40 bg-mint/15"
                            )}
                          >
                            <Icon className="h-4 w-4" strokeWidth={1.75} />
                          </span>
                          <span className="text-[1.02rem] font-medium tracking-tight">{item.label}</span>
                        </span>
                        <ArrowUpRight className="h-4 w-4 opacity-40 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-80" />
                      </Link>
                    </li>
                  );
                })}
              </ul>
              <div className="mt-5 flex items-center justify-around border-t border-fg/10 pt-5">
                {[
                  { href: `https://wa.me/${SITE.phoneRaw}`, label: "WhatsApp", Icon: WhatsAppIcon, ext: true },
                  { href: `tel:${SITE.phone.replace(/\s/g, "")}`, label: "Call", Icon: CallIcon },
                  { href: `mailto:${SITE.email}`, label: "Email", Icon: MailIcon },
                ].map((a) => (
                  <a
                    key={a.label}
                    href={a.href}
                    onClick={() => haptic(10)}
                    {...(a.ext ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="group flex flex-col items-center gap-2 text-xs font-medium text-fg/80 transition-transform active:scale-95"
                  >
                    <a.Icon className="h-11 w-11 transition-transform duration-300 group-hover:scale-110" />
                    <span>{a.label}</span>
                  </a>
                ))}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* ---- The dock ---- */}
      <nav aria-label="Mobile navigation" className="pointer-events-none fixed inset-x-0 bottom-0 z-[60] flex justify-center px-4 pb-[calc(0.7rem+var(--safe-bottom))] lg:hidden">
        <ul
          ref={dockRef}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerCancel}
          className="glass glass-strong pointer-events-auto flex w-full max-w-[440px] touch-none select-none items-center rounded-full p-1.5 shadow-[0_24px_60px_-10px_rgba(0,0,0,.85)]"
        >
          {TABS.map((t, i) => (
            <DockItem
              key={t.href}
              active={hoverIdx !== null ? hoverIdx === i : isActive(t.href)}
              onClick={() => haptic(10)}
              {...t}
            />
          ))}
          <DockItem
            label="More"
            icon={LayoutGrid}
            active={hoverIdx !== null ? hoverIdx === TABS.length : moreActive || moreOpen}
            onClick={() => { haptic(10); setMoreOpen((o) => !o); }}
          />
        </ul>
      </nav>
    </>
  );
}

function DockItem({ label, icon: Icon, href, onClick, active }: {
  label: string; icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
  href?: string; onClick?: () => void; active: boolean;
}) {
  const content = (
    <>
      {active && (
        <motion.span
          layoutId="dock-bubble"
          className="absolute inset-0 rounded-full border border-white/25 bg-gradient-to-b from-white/25 to-white/[0.08] shadow-[inset_0_1px_0_rgb(255_255_255/.4),0_0_24px_rgb(var(--mint)/.25)]"
          transition={{ type: "spring", stiffness: 380, damping: 30 }}
        />
      )}
      <span className={cn("relative z-10 flex flex-col items-center gap-1 transition-colors", active ? "text-white" : "text-fg/55")}>
        <Icon className="h-[19px] w-[19px]" strokeWidth={1.7} />
        <span className="text-[10px] font-medium leading-none">{label}</span>
      </span>
    </>
  );
  const cls = "relative flex h-[54px] w-full items-center justify-center rounded-full active:scale-95 transition-transform";
  return (
    <li className="flex-1">
      {href ? (
        <Link href={href} onClick={onClick} className={cls} aria-current={active ? "page" : undefined}>{content}</Link>
      ) : (
        <button onClick={onClick} className={cls} aria-haspopup="dialog">{content}</button>
      )}
    </li>
  );
}
