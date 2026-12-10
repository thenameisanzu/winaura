import { Check } from "lucide-react";
import { pageMeta } from "@/lib/seo";
import { PACKAGES } from "@/data/content";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { Glass } from "@/components/ui/Glass";

export const metadata = pageMeta("/packages");

export default function PackagesPage() {
  return (
    <>
      <PageHero eyebrow="Website development packages" title="Starting points for *every* stage." text={PACKAGES.intro} />

      <Section className="!pt-4">
        <div className="container-x">
          <div className="grid items-stretch gap-4 lg:grid-cols-3">
            {PACKAGES.tiers.map((t, i) => (
              <Reveal key={t.name} delay={i * 0.1}>
                {/* featured tier gets a subtle logo orange/blue rim */}
                <div className={t.featured ? "rounded-[2rem] bg-gradient-to-b from-mint/45 via-sky/35 to-white/15 p-px shadow-[0_0_40px_-20px_rgb(var(--mint)/.25)]" : ""}>
                  <div className={t.featured ? "h-full rounded-[calc(2rem-1px)] bg-bg" : "h-full"}>
                  <Glass sheen strong={t.featured} className="flex h-full flex-col rounded-[2rem] p-7 sm:p-9">
                    <div className="flex items-center justify-between">
                      <h2 className="text-3xl font-medium tracking-[-0.04em]">{t.name}</h2>
                    </div>
                    <p className="mt-2 text-sm text-fg/50">{t.for}</p>

                    <div className="my-8 border-y border-fg/10 py-7">
                      <div className="flex items-baseline gap-2">
                        <span className="text-4xl font-medium tracking-[-0.05em] sm:text-5xl">{t.price}</span>
                        {t.priceNote && <span className="text-sm text-fg/50">{t.priceNote}</span>}
                      </div>
                      {t.usdPrice && (
                        <p className="mt-2 font-mono text-xs tracking-wide text-fg/55">
                          {t.usdPrice}
                        </p>
                      )}
                    </div>

                    <ul className="flex-1 space-y-3.5">
                      {t.includes.map((inc) => (
                        <li key={inc} className="flex gap-3 text-[0.95rem] text-fg/75">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-mint" strokeWidth={2.2} /> {inc}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-10"><Button href="/contact" variant={t.featured ? "primary" : "glass"}>Request a Quote</Button></div>
                  </Glass>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <div className="mt-10 grid gap-6 text-sm leading-relaxed text-fg/50 md:grid-cols-2">
              {PACKAGES.notes.map((n) => <p key={n}>{n}</p>)}
            </div>
          </Reveal>
        </div>
      </Section>
    </>
  );
}
