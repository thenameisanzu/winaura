"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Home, Layers, LayoutGrid, Mail, MessageCircle, Newspaper, Phone, X } from "lucide-react";
import { MORE_NAV, SITE } from "@/data/site";
import { cn, EASE } from "@/lib/utils";

// Bottom tabs on phones & tablets (hidden ≥ lg)
const TABS = [
  { label: "Home", href: "/", icon: Home },
  { label: "Services", href: "/services", icon: Layers },
  { label: "Insights", href: "/insights", icon: Newspaper },
  { label: "Contact", href: "/contact", icon: Mail },
];

/**
 * Liquid-glass tab bar pinned to the bottom of the screen.
 * The active tab is a glass "bubble" that glides between tabs (shared layoutId).
 * "More" opens a draggable bottom sheet holding every other page.
 */
export function MobileDock() {
  const pathname = usePathname();
  const [moreOpen, setMoreOpen] = useState(false);

  useEffect(() => setMoreOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = moreOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [moreOpen]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(href + "/"));
  const moreActive = MORE_NAV.some((m) => isActive(m.href)) && !TABS.some((t) => isActive(t.href));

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
              onClick={() => setMoreOpen(false)}
            />
            <motion.div
              role="dialog" aria-modal="true" aria-label="More navigation"
              className="glass glass-strong fixed inset-x-2 bottom-2 z-[90] max-h-[86dvh] overflow-y-auto rounded-[2rem] px-6 pb-[calc(1.5rem+var(--safe-bottom))] pt-3 lg:hidden"
              initial={{ y: "110%" }} animate={{ y: 0 }} exit={{ y: "110%" }}
              transition={{ duration: 0.55, ease: EASE }}
              drag="y" dragConstraints={{ top: 0, bottom: 0 }} dragElastic={{ top: 0, bottom: 0.5 }}
              onDragEnd={(_, info) => info.offset.y > 110 && setMoreOpen(false)}
            >
              <div className="mx-auto mb-5 h-1 w-10 rounded-full bg-white/30" />
              <div className="mb-3 flex items-center justify-between">
                <p className="label">Explore</p>
                <button onClick={() => setMoreOpen(false)} aria-label="Close" className="grid h-9 w-9 place-items-center rounded-full bg-white/10">
                  <X className="h-4 w-4" />
                </button>
              </div>
              <ul className="sm:grid sm:grid-cols-2 sm:gap-x-8">
                {MORE_NAV.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className={cn("flex items-center justify-between border-b border-white/10 py-4 text-xl font-medium tracking-tight", isActive(item.href) && "text-mint")}>
                      {item.label} <ArrowUpRight className="h-4 w-4 opacity-40" />
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="mt-6 grid grid-cols-3 gap-3">
                {[
                  { href: `https://wa.me/${SITE.phoneRaw}`, label: "WhatsApp", icon: MessageCircle, ext: true },
                  { href: `tel:${SITE.phone.replace(/\s/g, "")}`, label: "Call", icon: Phone },
                  { href: `mailto:${SITE.email}`, label: "Email", icon: Mail },
                ].map((a) => (
                  <a key={a.label} href={a.href} {...(a.ext ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="flex flex-col items-center gap-2 rounded-2xl border border-white/10 bg-white/[0.05] py-4 text-xs text-fg/80">
                    <a.icon className="h-5 w-5 text-mint" /> {a.label}
                  </a>
                ))}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* ---- The dock ---- */}
      <nav aria-label="Mobile navigation" className="pointer-events-none fixed inset-x-0 bottom-0 z-[60] flex justify-center px-4 pb-[calc(0.7rem+var(--safe-bottom))] lg:hidden">
        <ul className="glass glass-strong pointer-events-auto flex w-full max-w-[440px] items-center rounded-full p-1.5 shadow-[0_24px_60px_-10px_rgba(0,0,0,.85)]">
          {TABS.map((t) => <DockItem key={t.href} active={isActive(t.href)} {...t} />)}
          <DockItem label="More" icon={LayoutGrid} active={moreActive || moreOpen} onClick={() => setMoreOpen((o) => !o)} />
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
  const cls = "relative flex h-[54px] w-full items-center justify-center rounded-full";
  return (
    <li className="flex-1">
      {href ? (
        <Link href={href} className={cls} aria-current={active ? "page" : undefined}>{content}</Link>
      ) : (
        <button onClick={onClick} className={cls} aria-haspopup="dialog">{content}</button>
      )}
    </li>
  );
}
