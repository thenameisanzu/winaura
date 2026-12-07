import { Bot, Code2, FileText, Palette, TrendingUp } from "lucide-react";
import { pageMeta } from "@/lib/seo";
import { EXPERTISE } from "@/data/content";
import { SITE } from "@/data/site";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Words } from "@/components/ui/Words";
import { Glass } from "@/components/ui/Glass";
import { CTABand } from "@/components/ui/CTABand";
import { TechLogo } from "@/components/ui/TechLogo";

export const metadata = pageMeta("/expertise");

const ICONS = [Code2, Bot, TrendingUp, Palette, FileText];

// Grouped capabilities (not a logo wall – per the content brief)
export default function ExpertisePage() {
  return (
    <>
      <PageHero eyebrow="Expertise & technology" title="The technologies behind our *digital* solutions." text={EXPERTISE.intro} />

      <Section className="!pt-4">
        <div className="container-x grid gap-4 lg:grid-cols-2">
          {EXPERTISE.groups.map((g, i) => {
            const Icon = ICONS[i];
            return (
              <Reveal key={g.title} delay={(i % 2) * 0.1} className={i === 0 ? "lg:col-span-2" : ""}>
                <Glass sheen className="h-full rounded-[2rem] p-7 sm:p-10">
                  <div className="flex items-start gap-5">
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl border border-white/15 bg-white/[0.06] text-mint"><Icon className="h-6 w-6" strokeWidth={1.5} /></span>
                    <div>
                      <h2 className="h3">{g.title}</h2>
                      <p className="mt-2 max-w-md text-fg/55">{g.text}</p>
                    </div>
                  </div>
                  <ul className="mt-8 flex flex-wrap gap-2.5">
                    {g.items.map((it) => (
                      <li
                        key={it}
                        className="group inline-flex items-center gap-2.5 rounded-full border border-fg/12 bg-fg/[0.04] py-2 pl-2.5 pr-4 text-[0.95rem] font-medium transition-all duration-300 hover:-translate-y-0.5 hover:border-mint/50 hover:bg-mint/10 hover:shadow-[0_8px_24px_-8px_rgb(var(--cyan)/0.35)]"
                      >
                        <TechLogo
                          name={it}
                          className="h-6 w-6 shrink-0 drop-shadow-sm transition-transform duration-300 group-hover:scale-110"
                        />
                        <span>{it}</span>
                      </li>
                    ))}
                  </ul>
                </Glass>
              </Reveal>
            );
          })}
        </div>
      </Section>

      <Section className="!pt-0">
        <div className="container-x text-center">
          <Reveal><p className="label">{EXPERTISE.purposeTitle}</p></Reveal>
          <Words text={EXPERTISE.purpose} className="mx-auto mt-8 max-w-4xl text-[clamp(1.6rem,3.6vw,3rem)] font-medium leading-[1.12] tracking-[-0.04em]" />
          <Reveal delay={0.2}><p className="mt-8 font-mono text-xs uppercase tracking-[0.18em] text-fg/45">{SITE.name} — {SITE.strapline}</p></Reveal>
        </div>
      </Section>
      <CTABand />
    </>
  );
}
