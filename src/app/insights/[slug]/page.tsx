import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { pageMeta } from "@/lib/seo";
import { INSIGHTS, getInsight, readTime } from "@/data/insights";
import { Reveal } from "@/components/ui/Reveal";
import { Words } from "@/components/ui/Words";
import { Glass } from "@/components/ui/Glass";
import { Section } from "@/components/ui/Section";
import { InsightCard } from "@/components/ui/InsightCard";
import { CTABand } from "@/components/ui/CTABand";

export function generateStaticParams() {
  return INSIGHTS.map((i) => ({ slug: i.slug }));
}
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = getInsight(slug);
  if (!a) return {};
  return pageMeta(`/insights/${slug}`, { title: `${a.title} | Winaura Technologies`, description: a.body.slice(0, 155).trimEnd() + "…" });
}

export default async function InsightPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = getInsight(slug);
  if (!article) notFound();
  const related = INSIGHTS.filter((i) => i.slug !== slug).slice(0, 3);

  return (
    <>
      <article>
        <header className="pb-10 pt-36 sm:pt-44">
          <div className="container-x max-w-4xl">
            <Reveal y={10}>
              <Link href="/insights" className="mb-10 inline-flex items-center gap-2 text-sm text-fg/55 transition-colors hover:text-mint"><ArrowLeft className="h-4 w-4" /> All insights</Link>
              <div className="flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.16em] text-fg/55">
                <span className="rounded-full border border-mint/40 bg-mint/10 px-3 py-1 text-mint">{article.tag}</span>
                <span>{readTime(article.body)} min read</span>
              </div>
            </Reveal>
            <Words as="h1" immediate text={article.title} className="h2 mt-8 !text-[clamp(2.2rem,5.4vw,4.4rem)]" delay={0.1} />
          </div>
        </header>

        <div className="container-x max-w-4xl pb-20 sm:pb-28">
          <Reveal>
            <Glass className="rounded-[2rem] p-7 sm:p-12">
              <p className="text-[clamp(1.2rem,2.3vw,1.7rem)] font-normal leading-[1.55] tracking-[-0.015em] text-fg/85">{article.body}</p>
            </Glass>
          </Reveal>
        </div>
      </article>

      <Section className="!pt-0">
        <div className="container-x">
          <p className="label">Keep reading</p>
          <div className="mt-8 grid gap-4 md:grid-cols-3">{related.map((a) => <InsightCard key={a.slug} insight={a} />)}</div>
        </div>
      </Section>
      <CTABand />
    </>
  );
}
