import { BookOpen, Code2, Megaphone, PenTool, Search, Sparkles } from "lucide-react";
import type { Service } from "@/data/services";

const MAP = { code: Code2, megaphone: Megaphone, search: Search, pen: PenTool, book: BookOpen, sparkles: Sparkles };

/** Maps the icon key stored in services.ts to a lucide icon. */
export function ServiceIcon({ name, className }: { name: Service["icon"]; className?: string }) {
  const Icon = MAP[name];
  return <Icon className={className} strokeWidth={1.4} />;
}
