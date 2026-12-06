"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Home, Layers, LayoutGrid, Mail, Newspaper, X } from "lucide-react";
import { MORE_NAV, SITE } from "@/data/site";
import { CallIcon, MailIcon, WhatsAppIcon } from "@/components/ui/ContactIcons";
import { cn, EASE } from "@/lib/utils";

// Bottom tabs on phones & tablets (hidden ≥ lg)
const TABS = [
  { label: "Home", href: "/", icon: Home },
  { label: "Services", href: "/services", icon: Layers },
  { label: "Insights", href: "/insights", icon: Newspaper },
  { label: "Contact", href: "/contact", icon: Mail },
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
  useEffect(() => {
    document.body.style.overflow = moreOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [moreOpen]);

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
              className="fixed inset-0 z-[80] bg-black/55 backdrop-blur-sm lg:hidden"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => { haptic(8); setMoreOpen(false); }}
            />
            <motion.div
              role="dialog" aria-modal="true" aria-label="More navigation"
              className="glass glass-strong fixed inset-x-2 bottom-2 z-[90] max-h-[86dvh] overflow-y-auto rounded-[2rem] px-6 pb-[calc(1.5rem+var(--safe-bottom))] pt-3 lg:hidden"
              initial={{ y: "110%" }} animate={{ y: 0 }} exit={{ y: "110%" }}
              transition={{ duration: 0.55, ease: EASE }}
              drag="y" dragConstraints={{ top: 0, bottom: 0 }} dragElastic={{ top: 0, bottom: 0.5 }}
              onDragEnd={(_, info) => { if (info.offset.y > 110) { haptic(10); setMoreOpen(false); } }}
            >
              <div className="mx-auto mb-5 h-1 w-10 rounded-full bg-white/30" />
              <div className="mb-3 flex items-center justify-between">
                <p className="label">Explore</p>
                <button onClick={() => { haptic(8); setMoreOpen(false); }} aria-label="Close" className="grid h-9 w-9 place-items-center rounded-full bg-white/10">
                  <X className="h-4 w-4" />
                </button>
              </div>
              <ul className="sm:grid sm:grid-cols-2 sm:gap-x-8">
                {MORE_NAV.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => haptic(8)}
                      className={cn("flex items-center justify-between border-b border-white/10 py-4 text-xl font-medium tracking-tight", isActive(item.href) && "text-mint")}
                    >
                      {item.label} <ArrowUpRight className="h-4 w-4 opacity-40" />
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="mt-6 grid grid-cols-3 gap-3">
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
                    className="flex flex-col items-center gap-2 rounded-2xl border border-white/10 bg-white/[0.05] py-4 text-xs font-medium text-fg/85 transition-transform active:scale-95"
                  >
                    <a.Icon className="h-8 w-8 drop-shadow-sm" /> {a.label}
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
