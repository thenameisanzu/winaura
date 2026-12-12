import Link from "next/link";
import {
  ArrowUpRight,
  Cpu,
  HelpCircle,
  Home,
  Info,
  Layers,
  Mail,
  Newspaper,
  Package,
} from "lucide-react";
import { LEGAL_NAV, NAV, SITE } from "@/data/site";
import { SERVICES } from "@/data/services";
import { Glass } from "@/components/ui/Glass";
import { CallIcon, MailIcon, WhatsAppIcon } from "@/components/ui/ContactIcons";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { Logo } from "./Logo";

const QUICK_ICONS: Record<string, React.ComponentType<{ className?: string; strokeWidth?: number }>> = {
  "/": Home,
  "/about": Info,
  "/services": Layers,
  "/packages": Package,
  "/expertise": Cpu,
  "/insights": Newspaper,
  "/faq": HelpCircle,
  "/contact": Mail,
};

/** Footer: one large glass panel holding brand, quick links with icons, services, and contact with WhatsApp CTA. */
export function Footer() {
  return (
    <footer className="relative z-10 px-3 pb-[calc(6.5rem+var(--safe-bottom))] sm:px-6 lg:pb-8">
      <Glass className="mx-auto max-w-[1280px] rounded-[2rem] px-6 py-12 sm:rounded-[2.5rem] sm:px-12 sm:py-16">
        <div className="grid gap-10 md:grid-cols-3 lg:grid-cols-12 lg:gap-8">
          <div className="md:col-span-3 lg:col-span-4">
            <Logo />
            <p className="mt-8 text-2xl font-medium leading-tight tracking-[-0.03em]">{SITE.tagline}</p>
            <p className="mt-4 max-w-sm text-fg/55">Technology, creative and digital solutions for businesses in India and around the world.</p>
          </div>

          <Col title="Quick links" className="lg:col-span-2">
            {NAV.map((n) => {
              const Icon = QUICK_ICONS[n.href] ?? ArrowUpRight;
              return (
                <FooterLink
                  key={n.href}
                  href={n.href}
                  icon={<Icon className="h-3.5 w-3.5 shrink-0 text-mint/85 transition-transform duration-300 group-hover:scale-110" strokeWidth={1.8} />}
                >
                  {n.label}
                </FooterLink>
              );
            })}
          </Col>

          <Col title="Services" className="lg:col-span-3">
            {SERVICES.map((s) => (
              <FooterLink
                key={s.slug}
                href={`/services/${s.slug}`}
                icon={<ServiceIcon name={s.icon} className="h-3.5 w-3.5 shrink-0 text-mint/85 transition-transform duration-300 group-hover:scale-110" />}
              >
                {s.title}
              </FooterLink>
            ))}
          </Col>

          <Col title="Contact" className="lg:col-span-3">
            <a
              href={SITE.gmailComposeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3 rounded-2xl border border-fg/10 bg-fg/[0.03] px-3 py-2.5 text-sm text-fg/80 transition-all duration-300 hover:-translate-y-0.5 hover:border-mint/40 hover:bg-fg/[0.06] hover:text-fg"
            >
              <MailIcon className="h-8 w-8 shrink-0 transition-transform duration-300 group-hover:scale-105" />
              <span className="min-w-0 truncate">{SITE.email}</span>
            </a>

            <div className="group flex items-center gap-3 rounded-2xl border border-fg/10 bg-fg/[0.03] px-3 py-2.5 text-sm text-fg/80 transition-all duration-300 hover:-translate-y-0.5 hover:border-mint/40 hover:bg-fg/[0.06] hover:text-fg">
              <CallIcon className="h-8 w-8 shrink-0 transition-transform duration-300 group-hover:scale-105" />
              <div className="flex flex-col gap-0.5">
                <a
                  href={`tel:${SITE.phone.replace(/\s/g, "")}`}
                  className="transition-colors hover:text-mint"
                >
                  {SITE.phone}
                </a>
                <a
                  href={`tel:${SITE.phoneSecondary.replace(/\s/g, "")}`}
                  className="transition-colors hover:text-mint"
                >
                  {SITE.phoneSecondary}
                </a>
              </div>
            </div>

            <a
              href={`https://wa.me/${SITE.whatsappRaw}`}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-1 inline-flex items-center justify-between gap-3 rounded-full border border-[#22c55e]/35 bg-[#22c55e]/10 py-2 pl-2.5 pr-4 text-sm font-medium text-fg transition-all duration-300 hover:-translate-y-0.5 hover:border-[#22c55e]/60 hover:bg-[#22c55e]/20 hover:shadow-[0_10px_24px_-8px_rgba(34,197,94,0.4)]"
            >
              <span className="flex items-center gap-2.5">
                <WhatsAppIcon className="h-8 w-8 shrink-0 transition-transform duration-300 group-hover:scale-105" />
                <span>Chat on WhatsApp</span>
              </span>
              <ArrowUpRight className="h-4 w-4 text-[#22c55e] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </Col>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-fg/10 pt-6 text-sm text-fg/45 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 {SITE.legalName}. All rights reserved.</p>
          <ul className="flex gap-6">
            {LEGAL_NAV.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="group relative inline-block transition-colors duration-300 hover:text-fg">
                  {l.label}
                  <span className="absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 bg-fg/50 transition-transform duration-300 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-x-100" />
                </Link>
              </li>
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

function FooterLink({
  href,
  icon,
  children,
}: {
  href: string;
  icon?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <Link href={href} className="group flex w-fit items-center gap-2.5 text-fg/70 transition-colors duration-300 hover:text-fg">
      {icon}
      <span className="relative">
        {children}
        <span className="absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 bg-gradient-to-r from-mint to-[rgb(var(--orange))] transition-transform duration-300 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-x-100" />
      </span>
    </Link>
  );
}
