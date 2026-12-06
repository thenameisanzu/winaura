import { pageMeta } from "@/lib/seo";
import { INSIGHTS } from "@/data/insights";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { InsightCard } from "@/components/ui/InsightCard";
import { CTABand } from "@/components/ui/CTABand";

export const metadata = pageMeta("/insights");

export default function InsightsPage() {
  return (
    <>
      <PageHero
        eyebrow="Insights"
        title="Ideas, knowledge and *digital* perspectives."
        text="Explore practical perspectives on technology and digital business to understand developments, assess opportunities and make informed decisions."
      />
      <Section className="!pt-4">
        <div className="container-x grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {INSIGHTS.map((a, i) => <Reveal key={a.slug} delay={(i % 3) * 0.08}><InsightCard insight={a} /></Reveal>)}
        </div>
      </Section>
      <CTABand />
    </>
  );
}
