import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { LEGAL_NAV, NAV, SITE } from "@/data/site";
import { SERVICES } from "@/data/services";
import { Glass } from "@/components/ui/Glass";
import { Logo } from "./Logo";

/** Footer: one large glass panel holding brand, links and contact. */
export function Footer() {
  return (
    <footer className="relative px-3 pb-[calc(6.5rem+var(--safe-bottom))] sm:px-6 lg:pb-8">
      <Glass className="mx-auto max-w-[1280px] rounded-[2rem] px-6 py-12 sm:rounded-[2.5rem] sm:px-12 sm:py-16">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo />
            <p className="mt-8 text-2xl font-medium leading-tight tracking-[-0.03em]">{SITE.tagline}</p>
            <p className="mt-4 max-w-sm text-fg/55">Technology, creative and digital solutions for businesses in India and around the world.</p>
          </div>

          <Col title="Quick links" className="lg:col-span-2">
            {NAV.map((n) => <FooterLink key={n.href} href={n.href}>{n.label}</FooterLink>)}
          </Col>

          <Col title="Services" className="lg:col-span-3">
            {SERVICES.map((s) => <FooterLink key={s.slug} href={`/services/${s.slug}`}>{s.title}</FooterLink>)}
          </Col>

          <Col title="Contact" className="lg:col-span-3">
            <a href={`mailto:${SITE.email}`} className="group inline-flex items-center gap-1 text-fg/70 transition-colors hover:text-mint">
              {SITE.email} <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition-opacity group-hover:opacity-100" />
            </a>
            <a href={`tel:${SITE.phone.replace(/\s/g, "")}`} className="text-fg/70 transition-colors hover:text-mint">{SITE.phone}</a>
            <p className="max-w-[16rem] text-sm leading-relaxed text-fg/45">{SITE.address}</p>
          </Col>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-6 text-sm text-fg/45 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 {SITE.legalName}. All rights reserved.</p>
          <ul className="flex gap-6">
            {LEGAL_NAV.map((l) => (
              <li key={l.href}><Link href={l.href} className="transition-colors hover:text-fg">{l.label}</Link></li>
            ))}
          </ul>
        </div>
      </Glass>
    </footer>
  );
}

function Col({ title, children, className }: { title: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={className}>
      <h3 className="label mb-6">{title}</h3>
      <div className="flex flex-col gap-3 text-[0.95rem]">{children}</div>
    </div>
  );
}
function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return <Link href={href} className="inline-block text-fg/70 transition-all duration-300 hover:translate-x-1 hover:text-mint">{children}</Link>;
}
