import { INSIGHTS } from "@/data/insights";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Words } from "@/components/ui/Words";
import { Button } from "@/components/ui/Button";
import { InsightCard } from "@/components/ui/InsightCard";

/** Three latest insights. */
export function InsightsPreview() {
  return (
    <Section className="pt-8 sm:pt-12">
      <div className="container-x">
        <div className="mb-12 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <Reveal><p className="label">Insights</p></Reveal>
            <Words text="Ideas, knowledge and *digital* perspectives." className="h2 mt-6 max-w-3xl" />
          </div>
          <Reveal><Button href="/insights" variant="glass">All insights</Button></Reveal>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {INSIGHTS.slice(0, 3).map((a, i) => (
            <Reveal key={a.slug} delay={i * 0.1}><InsightCard insight={a} /></Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
