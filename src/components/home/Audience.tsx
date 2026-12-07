import { Briefcase, ConciergeBell, GraduationCap, HeartPulse, Landmark, Rocket, ShoppingBag, Store } from "lucide-react";
import { AUDIENCES, HOME } from "@/data/content";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Words } from "@/components/ui/Words";
import { Glass } from "@/components/ui/Glass";
import { ServiceIconGradientDefs } from "@/components/ui/ServiceItemIcon";

const ICONS = [Rocket, Store, Briefcase, GraduationCap, HeartPulse, ShoppingBag, ConciergeBell, Landmark];

/** "Who we work with": statement on the left, eight pill-shaped sector badges with gradient SVG icons on the right. */
export function Audience() {
  return (
    <Section className="pt-8 sm:pt-12">
      <ServiceIconGradientDefs />
      <div className="container-x">
        <Glass className="rounded-[2rem] p-6 sm:rounded-[2.75rem] sm:p-10 lg:p-14">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <Reveal><p className="label">{HOME.audiencesTitle}</p></Reveal>
              <Words text="Who we work *with.*" className="h2 mt-6" />
              <Reveal delay={0.15}><p className="lead mt-6">{HOME.audiencesText}</p></Reveal>
            </div>
            <div className="grid grid-cols-1 content-start gap-3 sm:grid-cols-2 lg:col-span-7">
              {AUDIENCES.map((a, i) => {
                const Icon = ICONS[i];
                return (
                  <Reveal key={a} delay={i * 0.05} y={16}>
                    <div className="group flex items-center gap-3.5 rounded-full border border-fg/12 bg-fg/[0.04] px-3.5 py-3 transition-all duration-300 hover:-translate-y-0.5 hover:border-sky/45 hover:bg-fg/[0.08] hover:shadow-[0_10px_28px_-10px_rgb(var(--cyan)/0.28)]">
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-fg/12 bg-gradient-to-br from-sky/20 via-fg/[0.04] to-[rgb(var(--orange))]/20 shadow-[inset_0_1px_0_rgba(255,255,255,0.2)] transition-transform duration-300 group-hover:scale-110">
                        <Icon className="h-5 w-5" stroke="url(#winaura-icon-grad)" strokeWidth={1.9} />
                      </span>
                      <span className="text-[0.95rem] font-medium leading-snug tracking-tight text-fg">{a}</span>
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
