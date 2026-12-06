import { Check } from "lucide-react";
import { pageMeta } from "@/lib/seo";
import { APPROACH, EXPECT } from "@/data/content";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Words } from "@/components/ui/Words";
import { Glass } from "@/components/ui/Glass";
import { CTABand } from "@/components/ui/CTABand";
import { ProcessScroll } from "@/components/home/ProcessScroll";

export const metadata = pageMeta("/approach");

export default function ApproachPage() {
  return (
    <>
      <PageHero eyebrow="Our approach" title="A clear process. A *collaborative* partnership." text={APPROACH.intro} />

      <div className="py-6 lg:py-0"><ProcessScroll heading="From first discussion to *follow-up* support." /></div>

      <Section>
        <div className="container-x">
          <Glass className="rounded-[2rem] p-7 sm:rounded-[2.75rem] sm:p-12 lg:p-14">
            <div className="grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <Reveal><p className="label">What you can expect</p></Reveal>
                <Words text="Clarity at *every* step." className="h2 mt-6" />
              </div>
              <ul className="grid gap-3 sm:grid-cols-2 lg:col-span-7">
                {EXPECT.map((e, i) => (
                  <Reveal key={e} delay={i * 0.05} y={16}>
                    <li className="inner flex h-full gap-3.5 p-5 text-[1.02rem] leading-snug transition-all duration-300 hover:-translate-y-0.5 hover:border-mint/40 hover:bg-white/[0.07]">
                      <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-mint/15 text-mint"><Check className="h-3.5 w-3.5" strokeWidth={2.6} /></span>
                      {e}
                    </li>
                  </Reveal>
                ))}
              </ul>
            </div>
            <p className="mt-10 max-w-2xl text-sm text-fg/45">{APPROACH.note}</p>
          </Glass>
        </div>
      </Section>
      <CTABand />
    </>
  );
}
