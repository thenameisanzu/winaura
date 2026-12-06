"use client";

import { useRef } from "react";
import { cn } from "@/lib/utils";

type Props = React.HTMLAttributes<HTMLDivElement> & {
  /** pointer-following specular sheen on hover */
  sheen?: boolean;
  strong?: boolean;
  as?: "div" | "section" | "li" | "article" | "aside";
};

/**
 * The liquid-glass surface. Wrap content in <Glass className="rounded-3xl p-6">.
 * (Radius is chosen by the caller so the rim + sheen inherit it.)
 */
export function Glass({ sheen = false, strong = false, as: Tag = "div", className, onPointerMove, children, ...rest }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  const move = (e: React.PointerEvent<HTMLDivElement>) => {
    onPointerMove?.(e);
    if (!sheen || e.pointerType !== "mouse" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    ref.current.style.setProperty("--mx", `${e.clientX - r.left}px`);
    ref.current.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  const Comp = Tag as "div";
  return (
    <Comp ref={ref} onPointerMove={move} className={cn("glass", sheen && "glass-sheen", strong && "glass-strong", className)} {...rest}>
      {children}
    </Comp>
  );
}
