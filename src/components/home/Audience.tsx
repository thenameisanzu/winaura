import { Briefcase, ConciergeBell, GraduationCap, HeartPulse, Landmark, Rocket, ShoppingBag, Store } from "lucide-react";
import { AUDIENCES, HOME } from "@/data/content";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Words } from "@/components/ui/Words";
import { Glass } from "@/components/ui/Glass";

const ICONS = [Rocket, Store, Briefcase, GraduationCap, HeartPulse, ShoppingBag, ConciergeBell, Landmark];

/** "Who we work with": statement on the left, eight sector tiles on the right. */
export function Audience() {
  return (
    <Section className="pt-8 sm:pt-12">
      <div className="container-x">
        <Glass className="rounded-[2rem] p-6 sm:rounded-[2.75rem] sm:p-10 lg:p-14">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Reveal><p className="label">{HOME.audiencesTitle}</p></Reveal>
              <Words text="Who we work *with.*" className="h2 mt-6" />
              <Reveal delay={0.15}><p className="lead mt-6">{HOME.audiencesText}</p></Reveal>
            </div>
            <div className="grid grid-cols-2 content-start gap-3 sm:grid-cols-4 lg:col-span-7 lg:grid-cols-2 xl:grid-cols-4">
              {AUDIENCES.map((a, i) => {
                const Icon = ICONS[i];
                return (
                  <Reveal key={a} delay={i * 0.05} y={16}>
                    <div className="inner group relative flex h-full min-h-[128px] flex-col justify-between overflow-hidden p-4 transition-all duration-500 hover:-translate-y-1 hover:border-mint/40 hover:bg-white/[0.08]">
                      <span className="grid h-10 w-10 place-items-center rounded-xl border border-fg/10 bg-fg/[0.04] text-mint transition-all duration-300 group-hover:scale-110 group-hover:border-mint/40 group-hover:bg-mint/10">
                        <Icon className="h-5 w-5" strokeWidth={1.6} />
                      </span>
                      <span className="text-[0.95rem] font-medium leading-snug tracking-tight">{a}</span>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </Glass>
      </div>
    </Section>
  );
}
