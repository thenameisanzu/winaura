import { Eye, Gem, Handshake, Lightbulb, Palette, ShieldCheck, Sprout, Target, Compass } from "lucide-react";
import { pageMeta } from "@/lib/seo";
import { ABOUT } from "@/data/content";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Words } from "@/components/ui/Words";
import { Glass } from "@/components/ui/Glass";
import { CTABand } from "@/components/ui/CTABand";

export const metadata = pageMeta("/about");

const VALUE_ICONS = [Lightbulb, ShieldCheck, Gem, Handshake, Palette, Sprout];

export default function AboutPage() {
  const pillars = [
    { label: "Our vision", text: ABOUT.vision, icon: Eye },
    { label: "Our mission", text: ABOUT.mission, icon: Target },
    { label: "Our purpose", text: ABOUT.purpose, icon: Compass },
  ];

  return (
    <>
      <PageHero eyebrow="About us" title="Technology. Creativity. *Partnership.*" />

      {/* Intro */}
      <Section className="!pt-4">
        <div className="container-x grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-6"><p className="text-2xl font-medium leading-snug tracking-[-0.03em] sm:text-3xl">{ABOUT.intro[0]}</p></Reveal>
          <Reveal delay={0.15} className="lg:col-span-5 lg:col-start-8"><p className="lead">{ABOUT.intro[1]}</p></Reveal>
        </div>
      </Section>

      {/* Practical approach */}
      <Section className="!pt-0">
        <div className="container-x">
          <Glass strong className="rounded-[2rem] p-7 sm:rounded-[2.75rem] sm:p-12 lg:p-16">
            <Reveal><p className="label">{ABOUT.practicalTitle}</p></Reveal>
            <Words text={ABOUT.practical} className="mt-8 max-w-4xl text-[clamp(1.5rem,3.4vw,2.8rem)] font-medium leading-[1.15] tracking-[-0.035em]" />
          </Glass>
        </div>
      </Section>

      {/* Vision / mission / purpose */}
      <Section className="!pt-0">
        <div className="container-x grid gap-4 md:grid-cols-3">
          {pillars.map((p, i) => (
            <Reveal key={p.label} delay={i * 0.1}>
              <Glass sheen className="h-full rounded-[1.75rem]">
                <div className="flex h-full min-h-[330px] flex-col justify-between p-7 sm:p-8">
                  <div className="flex items-center gap-3">
                    <span className="grid h-11 w-11 place-items-center rounded-2xl border border-white/15 bg-white/[0.06] text-mint"><p.icon className="h-5 w-5" strokeWidth={1.5} /></span>
                    <p className="label">{p.label}</p>
                  </div>
                  <p className="text-[1.5rem] font-medium leading-[1.2] tracking-[-0.03em]">{p.text}</p>
                </div>
              </Glass>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Philosophy */}
      <Section className="!pt-0">
        <div className="container-x">
          <Reveal><p className="label">Our philosophy</p></Reveal>
          <Words text={ABOUT.philosophy} className="mt-8 max-w-5xl text-[clamp(1.8rem,4.4vw,3.8rem)] font-medium leading-[1.08] tracking-[-0.04em]" />
        </div>
      </Section>

      {/* Values */}
      <Section className="!pt-0">
        <div className="container-x">
          <Reveal><p className="label">Our values</p></Reveal>
          <Words text="What we *stand* for." className="h2 mt-6" />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {ABOUT.values.map((v, i) => {
              const Icon = VALUE_ICONS[i];
              return (
                <Reveal key={v.title} delay={(i % 3) * 0.08}>
                  <Glass sheen className="h-full rounded-[1.75rem] p-7">
                    <Icon className="h-7 w-7 text-mint" strokeWidth={1.4} />
                    <h3 className="h3 mt-10">{v.title}</h3>
                    <p className="mt-2 text-fg/55">{v.text}</p>
                  </Glass>
                </Reveal>
              );
            })}
          </div>
        </div>
      </Section>

      {/* Commitment */}
      <Section className="!pt-0">
        <div className="container-x">
          <Reveal><p className="label">Our commitment</p></Reveal>
          <div className="mt-8">
            {ABOUT.commitment.map((c, i) => (
              <Reveal key={c} delay={i * 0.12}>
                <p className={`h1 ${i === 1 ? "text-grad" : ""}`}>{c}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      <CTABand />
    </>
  );
}
