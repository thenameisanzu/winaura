// Central site configuration: brand, contact details, navigation.
// Edit values here and they update everywhere (header, footer, contact, SEO).

export const SITE = {
  name: "Winaura Technologies",
  legalName: "Winaura Technologies LLP",
  tagline: "Your Partner in Digital Progress.",
  strapline: "Building Digital Experiences. Creating New Possibilities.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://winauraglobal.com",
  email: "winauratech@gmail.com",
  phone: "+91 9495856844",
  // digits only, for wa.me / tel: links
  phoneRaw: "919495856844",
  address: "Christuraj Grande, Kottaramattam, Pala, Kottayam, Kerala, India",
  // Add the approved Amazon / publisher URL for the book here. The button
  // on the AI Solutions page only appears when this is non-empty.
  bookUrl: "",
};

export type NavItem = { label: string; href: string };

// Primary navigation (desktop header + footer quick links)
export const NAV: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Expertise & Technology", href: "/expertise" },
  { label: "Our Approach", href: "/approach" },
  { label: "Selected Work", href: "/work" },
  { label: "Insights", href: "/insights" },
  { label: "Contact", href: "/contact" },
];

// Compact header links (desktop) – shorter labels so the bar stays clean
export const HEADER_NAV: NavItem[] = [
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Packages", href: "/packages" },
  { label: "Expertise", href: "/expertise" },
  { label: "Approach", href: "/approach" },
  { label: "Insights", href: "/insights" },
];

// Extra links shown in the mobile "More" sheet
export const MORE_NAV: NavItem[] = [
  { label: "About Us", href: "/about" },
  { label: "Packages", href: "/packages" },
  { label: "Expertise & Technology", href: "/expertise" },
  { label: "Selected Work", href: "/work" },
  { label: "FAQ", href: "/faq" },
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Service", href: "/terms" },
];

export const LEGAL_NAV: NavItem[] = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Service", href: "/terms" },
];
