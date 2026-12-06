import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { readTime, type Insight } from "@/data/insights";
import { Glass } from "./Glass";

/** Article teaser used on Home and /insights. */
export function InsightCard({ insight }: { insight: Insight }) {
  return (
    <Glass sheen className="h-full rounded-[1.75rem]">
      <Link href={`/insights/${insight.slug}`} className="group flex h-full min-h-[300px] flex-col justify-between p-6 sm:p-7">
        <span className="w-fit rounded-full border border-white/15 bg-white/[0.06] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-fg/70">{insight.tag}</span>
        <div>
          <h3 className="text-[1.45rem] font-medium leading-[1.12] tracking-[-0.03em] transition-colors group-hover:text-mint sm:text-[1.6rem]">{insight.title}</h3>
          <p className="mt-4 line-clamp-3 text-sm leading-relaxed text-fg/50">{insight.body}</p>
          <div className="mt-6 flex items-center justify-between text-sm text-fg/45">
            <span className="font-mono text-xs">{readTime(insight.body)} min read</span>
            <span className="grid h-10 w-10 place-items-center rounded-full border border-white/15 bg-white/5 transition-all duration-500 group-hover:rotate-45 group-hover:bg-white group-hover:text-bg">
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </div>
        </div>
      </Link>
    </Glass>
  );
}
