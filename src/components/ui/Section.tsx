import { cn } from "@/lib/utils";

/** Standard vertical rhythm. */
export function Section({ children, className, id }: { children: React.ReactNode; className?: string; id?: string }) {
  return (
    <section id={id} className={cn("relative py-12 sm:py-14 lg:py-16", className)}>
      {children}
    </section>
  );
}

/** Mono label + headline + optional lead, used at the top of most sections. */
export function SectionHead({ children }: { children: React.ReactNode }) {
  return <div className="mb-8 max-w-3xl sm:mb-10 lg:mb-12">{children}</div>;
}
