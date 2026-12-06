import { cn } from "@/lib/utils";

/** Standard vertical rhythm. */
export function Section({ children, className, id }: { children: React.ReactNode; className?: string; id?: string }) {
  return (
    <section id={id} className={cn("relative py-20 sm:py-28 lg:py-40", className)}>
      {children}
    </section>
  );
}

/** Mono label + headline + optional lead, used at the top of most sections. */
export function SectionHead({ children }: { children: React.ReactNode }) {
  return <div className="mb-12 max-w-3xl sm:mb-16 lg:mb-20">{children}</div>;
}
