import Link from "next/link";
import { ArrowUpRight, Compass, FileText, Layers, Rocket, TrendingUp } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Words } from "@/components/ui/Words";
import { Glass } from "@/components/ui/Glass";
import { ServiceIconGradientDefs } from "@/components/ui/ServiceItemIcon";

const STEPS = [
  { num: "01", title: "Discover", icon: Compass },
  { num: "02", title: "Plan", icon: FileText },
  { num: "03", title: "Create", icon: Layers },
  { num: "04", title: "Launch", icon: Rocket },
  { num: "05", title: "Improve", icon: TrendingUp },
] as const;

/** Compact "A clear, collaborative process" section for the Home page. */
export function HomeProcess() {
  return (
    <Section className="pt-8 sm:pt-12">
      <ServiceIconGradientDefs />
      <div className="container-x">
        <Glass sheen className="relative overflow-hidden rounded-[2rem] p-7 sm:rounded-[2.5rem] sm:p-10 lg:p-14">
          {/* Subtle ambient glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-sky/15 blur-3xl"
          />

          <div className="relative z-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <Reveal><p className="label">Our approach</p></Reveal>
              <Words text="A clear, *collaborative* process." className="h2 mt-5 max-w-2xl" />
              <Reveal delay={0.15}>
                <p className="lead mt-4 max-w-2xl">
                  Discover your requirements. Plan the right approach. Create the agreed solution.
                  Test and launch. Improve through agreed support and further development.
                </p>
              </Reveal>
            </div>

            <Reveal delay={0.2}>
              <Link
                href="/about#approach"
                className="group inline-flex shrink-0 items-center gap-2.5 rounded-full border border-fg/15 bg-fg/[0.04] px-5 py-2.5 text-sm font-medium text-fg/85 transition-all duration-300 hover:-translate-y-0.5 hover:border-mint/45 hover:bg-fg/[0.08] hover:text-fg"
              >
                <span>Our approach</span>
                <ArrowUpRight className="h-4 w-4 text-mint transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </Reveal>
          </div>

          {/* 5-step pill strip with gradient SVG icons */}
          <div className="relative z-10 mt-10 grid grid-cols-1 gap-3 xs:grid-cols-2 sm:grid-cols-3 lg:grid-cols-5">
            {STEPS.map((s, i) => {
              const Icon = s.icon;
              return (
                <Reveal key={s.title} delay={i * 0.06} y={16}>
                  <div className="group flex items-center gap-3.5 rounded-full border border-fg/12 bg-fg/[0.04] px-3.5 py-2.5 transition-all duration-300 hover:-translate-y-0.5 hover:border-sky/45 hover:bg-fg/[0.08] hover:shadow-[0_10px_28px_-10px_rgb(var(--cyan)/0.28)]">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-fg/12 bg-gradient-to-br from-sky/20 via-fg/[0.04] to-[rgb(var(--orange))]/20 shadow-[inset_0_1px_0_rgba(255,255,255,0.2)] transition-transform duration-300 group-hover:scale-110">
                      <Icon className="h-5 w-5" stroke="url(#winaura-icon-grad)" strokeWidth={1.9} />
                    </span>
                    <div>
                      <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-fg/50">
                        {s.num}
                      </span>
                      <span className="text-sm font-semibold tracking-tight text-fg">
                        {s.title}
                      </span>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </Glass>
      </div>
    </Section>
  );
}
