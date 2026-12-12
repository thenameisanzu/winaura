import Image from "next/image";
import { Compass, Layers, Cpu, MessagesSquare, TrendingUp } from "lucide-react";
import { WHY } from "@/data/content";
import { Section, SectionHead } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Words } from "@/components/ui/Words";
import { Glass } from "@/components/ui/Glass";

const ICONS = [Compass, Layers, Cpu, MessagesSquare, TrendingUp];
const IMAGES = [
  "/images/why-business.jpg",
  "/images/why-integrated.jpg",
  "/images/why-innovation.jpg",
  "/images/hero-aura.jpg",
  "/images/why-growth.jpg",
];
const LIGHT_IMAGES = [
  "/images/winauraimg-light/why-business.jpg",
  "/images/winauraimg-light/why-integrated.jpg",
  "/images/winauraimg-light/why-innovation.jpg",
  "/images/winauraimg-light/hero-aura.jpg",
  "/images/winauraimg-light/why-growth.jpg",
];
// 3 + 3 / 2 + 2 + 2 on large screens
const SPAN = ["lg:col-span-3", "lg:col-span-3", "lg:col-span-2", "lg:col-span-2", "lg:col-span-2"];

/** Why Winaura: five principles as a vibrant, theme-adaptive visual glass bento. */
export function Why() {
  return (
    <Section className="pt-4 sm:pt-6 lg:pt-8">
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
                <Glass sheen className="group relative h-full overflow-hidden rounded-[1.75rem] bg-[#090b10] [.light_&]:bg-[#ffffff]">
                  {/* Vibrant 3D artwork backdrop (Dark & Light sets) */}
                  <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
                    <Image
                      src={IMAGES[i]}
                      alt=""
                      fill
                      quality={85}
                      sizes="(max-width: 1024px) 92vw, 40vw"
                      className="object-cover object-right opacity-80 transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-105 [.light_&]:hidden"
                    />
                    <Image
                      src={LIGHT_IMAGES[i]}
                      alt=""
                      fill
                      quality={85}
                      sizes="(max-width: 1024px) 92vw, 40vw"
                      className="hidden object-cover object-right opacity-90 transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-105 [.light_&]:block"
                    />
                    {/* Dark mode readability scrims */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#090b10] via-[#090b10]/70 to-[#090b10]/20 [.light_&]:hidden" />
                    <div className="absolute inset-0 bg-gradient-to-r from-[#090b10]/90 via-[#090b10]/40 to-transparent [.light_&]:hidden" />
                    {/* Light mode readability scrims */}
                    <div className="absolute inset-0 hidden bg-gradient-to-t from-[#ffffff] via-[#ffffff]/75 to-[#ffffff]/10 [.light_&]:block" />
                    <div className="absolute inset-0 hidden bg-gradient-to-r from-[#ffffff]/95 via-[#ffffff]/55 to-transparent [.light_&]:block" />
                  </div>

                  <div className="relative z-10 flex h-full min-h-[260px] flex-col justify-between p-7 sm:min-h-[280px] sm:p-8">
                    <span className="grid h-12 w-12 place-items-center rounded-2xl border border-[#ffffff]/20 bg-[#0e121a]/80 text-[#94c5f2] backdrop-blur-md transition-all duration-500 group-hover:scale-105 group-hover:border-[#94c5f2]/50 [.light_&]:border-fg/12 [.light_&]:bg-[#ffffff]/85 [.light_&]:text-[#0b3558]">
                      <Icon className="h-6 w-6" strokeWidth={1.5} />
                    </span>
                    <div>
                      <h3 className="h3 text-[#edf1f5] [.light_&]:text-[#0b2036]">{w.title}</h3>
                      <p className="mt-3 max-w-xs text-[#edf1f5]/75 [.light_&]:text-[#0b2036]/70">{w.text}</p>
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
