import { Reveal } from "./Reveal";
import { Words } from "./Words";

/** Hero for inner pages. `aside` (optional) renders on the right on large screens. */
export function PageHero({
  eyebrow,
  title,
  text,
  children,
  aside,
}: {
  eyebrow: string;
  title: string;
  text?: string;
  children?: React.ReactNode;
  aside?: React.ReactNode;
}) {
  return (
    <section className={`relative pb-14 ${aside ? "pt-24 sm:pt-32" : "pt-36 sm:pt-44"} sm:pb-20 lg:pt-52`}>
      <div className={`container-x grid items-center gap-8 lg:gap-12 ${aside ? "lg:grid-cols-12" : ""}`}>
        <div className={aside ? "order-2 lg:order-none lg:col-span-7" : "max-w-5xl"}>
          <Reveal y={10}><p className="label">{eyebrow}</p></Reveal>
          <Words as="h1" immediate delay={0.1} text={title} className={`h1 mt-7 ${aside ? "lg:!text-[clamp(2.4rem,4.2vw,4rem)]" : ""}`} />
          {text && (
            <Reveal delay={0.35}><p className="lead mt-8 max-w-2xl">{text}</p></Reveal>
          )}
          {children && <Reveal delay={0.5}><div className="mt-10">{children}</div></Reveal>}
        </div>
        {aside && <Reveal delay={0.3} className="order-1 lg:order-none lg:col-span-5">{aside}</Reveal>}
      </div>
    </section>
  );
}
