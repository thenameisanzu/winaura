import { Compass, Layers, Cpu, MessagesSquare, TrendingUp } from "lucide-react";
import { WHY } from "@/data/content";
import { Section, SectionHead } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Words } from "@/components/ui/Words";
import { Glass } from "@/components/ui/Glass";

const ICONS = [Compass, Layers, Cpu, MessagesSquare, TrendingUp];
// 3 + 3 / 2 + 2 + 2 on large screens
const SPAN = ["lg:col-span-3", "lg:col-span-3", "lg:col-span-2", "lg:col-span-2", "lg:col-span-2"];

/** Why Winaura: five principles as a glass bento. */
export function Why() {
  return (
    <Section className="pt-8 sm:pt-12">
      <div className="container-x">
        <SectionHead>
          <Reveal><p className="label">Why Winaura</p></Reveal>
          <Words text="Why *Winaura.*" className="h2 mt-6" />
        </SectionHead>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
          {WHY.map((w, i) => {
            const Icon = ICONS[i];
            return (
              <Reveal key={w.title} delay={(i % 3) * 0.08} className={`${SPAN[i]} ${i === 4 ? "sm:col-span-2" : ""}`}>
                <Glass sheen className="group relative h-full overflow-hidden rounded-[1.75rem]">
                  {/* oversized faint icon as texture */}
                  <Icon aria-hidden strokeWidth={0.8} className="pointer-events-none absolute -bottom-6 -right-6 h-44 w-44 text-white/[0.05] transition-all duration-700 group-hover:scale-110 group-hover:text-white/[0.09]" />
                  <div className="relative flex h-full min-h-[240px] flex-col justify-between p-7 sm:p-8">
                    <span className="grid h-12 w-12 place-items-center rounded-2xl border border-white/15 bg-white/[0.06] text-mint transition-all duration-500 group-hover:scale-105 group-hover:border-mint/40">
                      <Icon className="h-6 w-6" strokeWidth={1.5} />
                    </span>
                    <div>
                      <h3 className="h3">{w.title}</h3>
                      <p className="mt-3 max-w-xs text-fg/55">{w.text}</p>
                    </div>
                  </div>
                </Glass>
              </Reveal>
            );
          })}
        </div>
      </div>
    </Section>
  );
}
