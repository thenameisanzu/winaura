// Central site configuration: brand, contact details, navigation.
// Edit values here and they update everywhere (header, footer, contact, SEO).

export const SITE = {
  name: "Winaura Technologies",
  legalName: "Winaura Technologies LLP",
  tagline: "Your Partner in Digital Progress.",
  strapline: "Building Digital Experiences. Creating New Possibilities.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://winauraglobal.com",
  email: "winauraglobal@gmail.com",
  gmailComposeUrl: "https://mail.google.com/mail/?view=cm&fs=1&to=winauraglobal@gmail.com",
  phone: "+91 8590927374",
  phoneSecondary: "+91 9495856844",
  whatsapp: "+91 8590927374",
  // digits only, for wa.me / tel: links
  phoneRaw: "918590927374",
  whatsappRaw: "918590927374",
  address: "Christuraj Grande, Kottaramattam, Pala, Kottayam, Kerala, India",
  // Add the approved Amazon / publisher URL for the book here. The button
  // on the AI Solutions page only appears when this is non-empty.
  bookUrl: "https://www.amazon.in/AI-Everyday-Life-Essential-Understanding/dp/9390759315",
};

export type NavItem = { label: string; href: string };

// Primary navigation (footer quick links)
export const NAV: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Packages", href: "/packages" },
  { label: "Expertise & Technology", href: "/expertise" },
  { label: "Insights", href: "/insights" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
];

// Consistent primary links (desktop header) – Approach merged into About; FAQ added
export const HEADER_NAV: NavItem[] = [
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Packages", href: "/packages" },
  { label: "Expertise", href: "/expertise" },
  { label: "Insights", href: "/insights" },
  { label: "FAQ", href: "/faq" },
];

// Links shown in the mobile "More" sheet (pages not in the 4 primary bottom tabs)
export const MORE_NAV: NavItem[] = [
  { label: "Packages", href: "/packages" },
  { label: "Expertise", href: "/expertise" },
  { label: "Insights", href: "/insights" },
  { label: "Contact Us", href: "/contact" },
  { label: "Privacy Policy", href: "/legal#privacy" },
  { label: "Terms of Service", href: "/legal#terms" },
];

export const LEGAL_NAV: NavItem[] = [
  { label: "Privacy Policy", href: "/legal#privacy" },
  { label: "Terms of Service", href: "/legal#terms" },
];
