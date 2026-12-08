import {
  BarChart3,
  BookMarked,
  BookOpen,
  BookOpenCheck,
  Bot,
  Building2,
  Calendar,
  Code2,
  Compass,
  Cpu,
  FileText,
  Gauge,
  Gem,
  GraduationCap,
  KeyRound,
  Layers,
  LayoutTemplate,
  Lightbulb,
  MapPin,
  MousePointerClick,
  Newspaper,
  Palette,
  PenTool,
  PlugZap,
  Presentation,
  RefreshCw,
  SearchCheck,
  Share2,
  ShoppingBag,
  Sparkles,
  Tablet,
  Target,
  ThumbsUp,
  TrendingUp,
  Users,
  Wand2,
  Workflow,
  type LucideIcon,
} from "lucide-react";

const ITEM_ICONS: Record<string, LucideIcon> = {
  // Website Design & Development
  "Corporate and business websites": Building2,
  "WordPress website design and development": LayoutTemplate,
  "E-commerce websites and online stores": ShoppingBag,
  "Landing pages and campaign websites": MousePointerClick,
  "Website redesign and modernisation": RefreshCw,
  "Website maintenance and performance optimisation": Gauge,

  // Digital Marketing
  "Digital marketing strategy and planning": Compass,
  "Google Ads campaign setup and management": Target,
  "Meta advertising campaigns": Share2,
  "Campaign creative and content support": Sparkles,
  "Lead generation campaigns": Users,
  "Monitoring, optimisation and reporting": BarChart3,

  // SEO & Social Media
  "SEO audits and recommendations": SearchCheck,
  "Technical and on-page SEO": Code2,
  "Keyword and search-intent research": KeyRound,
  "Content optimisation and local SEO": MapPin,
  "Social media strategy and planning": Calendar,
  "Social media content and account management": ThumbsUp,

  // Branding & Graphic Design
  "Logo design and refinement": Gem,
  "Visual and corporate identity systems": Palette,
  "Brand guidelines and stationery": BookMarked,
  "Company profiles and presentations": Presentation,
  "Brochures, catalogues and promotional materials": BookOpen,
  "Digital graphics, social media creatives and print design": PenTool,

  // Digital Publishing
  "E-book and EPUB production": Tablet,
  "Kindle-ready e-book formatting": BookOpenCheck,
  "Digital magazines and journals": Newspaper,
  "Corporate reports and publications": FileText,
  "Interactive PDFs, catalogues and brochures": Layers,
  "Educational and training materials": GraduationCap,

  // AI Solutions & Automation
  "AI-Powered Business Solutions": Cpu,
  "Intelligent Workflow Automation": Workflow,
  "AI-Assisted Content & Creative Production": Wand2,
  "AI-Supported Digital Marketing": TrendingUp,
  "AI Chatbots & Virtual Assistants": Bot,
  "AI Integration & Technology Consulting": PlugZap,
  "AI Training & Awareness": GraduationCap,
  "AI Adoption & Business Consulting": Lightbulb,
};

/** Global SVG linear gradient definition (WinAura Blue → Orange) for vector icons. */
export function ServiceIconGradientDefs() {
  return (
    <svg width="0" height="0" className="pointer-events-none absolute" aria-hidden="true">
      <defs>
        <linearGradient id="winaura-icon-grad" gradientUnits="userSpaceOnUse" x1="2" y1="2" x2="22" y2="22">
          <stop offset="0%" stopColor="#38BDF8" />
          <stop offset="50%" stopColor="#3B82F6" />
          <stop offset="100%" stopColor="#F97316" />
        </linearGradient>
      </defs>
    </svg>
  );
}

/** Topic-matched vector icon rendered with WinAura's Blue-to-Orange gradient. */
export function ServiceItemIcon({ title }: { title: string }) {
  const Icon = ITEM_ICONS[title] ?? Sparkles;
  return (
    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl border border-fg/12 bg-gradient-to-br from-sky/15 via-fg/[0.04] to-[rgb(var(--orange))]/15 shadow-[inset_0_1px_0_rgba(255,255,255,0.16)] transition-transform duration-300 group-hover:scale-110">
      <Icon className="h-5 w-5" stroke="url(#winaura-icon-grad)" strokeWidth={1.85} />
    </span>
  );
}
