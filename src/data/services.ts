// All service content in one place. Each service has a landing card (home +
// /services) and a full detail page (/services/[slug]).

export type Service = {
  slug: string;
  index: string; // "01"
  short: string; // card title
  title: string; // detail page heading label
  headline: string;
  summary: string; // what it helps you achieve (home table)
  description: string;
  items: { title: string; text?: string }[];
  icon: "code" | "megaphone" | "search" | "pen" | "book" | "sparkles";
};

export const SERVICES: Service[] = [
  {
    slug: "website-development",
    index: "01",
    short: "Website Design & Development",
    title: "Website Design & Development",
    headline: "Websites built around your business.",
    summary: "Create a professional, responsive and effective online presence.",
    description:
      "We design and develop responsive websites that communicate your value, reflect your brand and make it easy for visitors to take action. Our focus includes usability, performance, accessibility and the needs of your audience.",
    items: [
      { title: "Corporate and business websites" },
      { title: "WordPress website design and development" },
      { title: "E-commerce websites and online stores" },
      { title: "Landing pages and campaign websites" },
      { title: "Website redesign and modernisation" },
      { title: "Website maintenance and performance optimisation" },
    ],
    icon: "code",
  },
  {
    slug: "digital-marketing",
    index: "02",
    short: "Digital Marketing",
    title: "Digital Marketing & Campaign Management",
    headline: "Reach the right people. Make every campaign count.",
    summary: "Reach relevant audiences and generate meaningful opportunities.",
    description:
      "We plan and manage digital campaigns around your audience, offer and business objectives. Services may combine strategy, creative content, paid media, lead generation and performance analysis. AI-assisted tools may support research and workflows, with human review guiding the work.",
    items: [
      { title: "Digital marketing strategy and planning" },
      { title: "Google Ads campaign setup and management" },
      { title: "Meta advertising campaigns" },
      { title: "Campaign creative and content support" },
      { title: "Lead generation campaigns" },
      { title: "Monitoring, optimisation and reporting" },
    ],
    icon: "megaphone",
  },
  {
    slug: "seo-social-media",
    index: "03",
    short: "SEO & Social Media",
    title: "Search Engine Optimisation (SEO) & Social Media",
    headline: "Build visibility. Strengthen connections.",
    summary: "Improve online discoverability and audience engagement.",
    description:
      "We help businesses improve search visibility and maintain meaningful social media engagement through practical, consistent activity aligned with their website and marketing objectives. SEO is an ongoing process; outcomes depend on competition, website condition, content quality and other factors.",
    items: [
      { title: "SEO audits and recommendations" },
      { title: "Technical and on-page SEO" },
      { title: "Keyword and search-intent research" },
      { title: "Content optimisation and local SEO" },
      { title: "Social media strategy and planning" },
      { title: "Social media content and account management" },
    ],
    icon: "search",
  },
  {
    slug: "branding-graphic-design",
    index: "04",
    short: "Branding & Graphic Design",
    title: "Corporate Branding & Graphic Design",
    headline: "Create a clear and consistent identity.",
    summary: "Build a distinctive and consistent brand identity.",
    description:
      "We develop and refine visual identities and communication materials that help businesses present themselves consistently across digital and print channels.",
    items: [
      { title: "Logo design and refinement" },
      { title: "Visual and corporate identity systems" },
      { title: "Brand guidelines and stationery" },
      { title: "Company profiles and presentations" },
      { title: "Brochures, catalogues and promotional materials" },
      { title: "Digital graphics, social media creatives and print design" },
    ],
    icon: "pen",
  },
  {
    slug: "digital-publishing",
    index: "05",
    short: "Digital Publishing",
    title: "Digital Publishing & Content Solutions",
    headline: "Turn knowledge and ideas into professional publications.",
    summary: "Turn ideas and information into professional digital publications.",
    description:
      "We prepare written and visual content for digital reading and distribution, with attention to structure, readability, presentation and format requirements.",
    items: [
      { title: "E-book and EPUB production" },
      { title: "Kindle-ready e-book formatting" },
      { title: "Digital magazines and journals" },
      { title: "Corporate reports and publications" },
      { title: "Interactive PDFs, catalogues and brochures" },
      { title: "Educational and training materials" },
    ],
    icon: "book",
  },
  {
    slug: "ai-solutions",
    index: "06",
    short: "AI Solutions & Automation",
    title: "AI Solutions & Intelligent Automation",
    headline: "Make business processes smarter with AI.",
    summary: "Apply AI and automation to improve selected workflows and productivity.",
    description:
      "We help businesses explore practical applications of artificial intelligence and automation to improve productivity, support content and communication, and streamline selected workflows. Solutions are shaped around business needs, with appropriate human oversight.",
    items: [
      {
        title: "AI-Powered Business Solutions",
        text: "Applying AI to research, administration, communication and selected business operations.",
      },
      {
        title: "Intelligent Workflow Automation",
        text: "Streamlining repetitive tasks and connecting business processes through appropriate automation tools.",
      },
      {
        title: "AI-Assisted Content & Creative Production",
        text: "Using AI to support research, content development, copywriting and creative workflows.",
      },
      {
        title: "AI-Supported Digital Marketing",
        text: "Applying AI tools to campaign planning, content workflows, audience analysis and marketing optimisation.",
      },
      {
        title: "AI Chatbots & Virtual Assistants",
        text: "Creating conversational experiences for customer enquiries, engagement and support.",
      },
      {
        title: "AI Integration & Technology Consulting",
        text: "Helping businesses identify, evaluate and implement AI technologies that address practical requirements.",
      },
      {
        title: "AI Training & Awareness",
        text: "Providing AI literacy, practical workshops and training programmes for business owners, professionals and organisational teams.",
      },
      {
        title: "AI Adoption & Business Consulting",
        text: "Helping organisations assess AI opportunities, select suitable tools, plan implementation and adopt AI responsibly.",
      },
    ],
    icon: "sparkles",
  },
];

export const getService = (slug: string) => SERVICES.find((s) => s.slug === slug);

// Extra content shown only on the AI Solutions page
export const AI_LEARNING = {
  title: "AI knowledge and learning",
  text: "Our work with AI also includes helping people understand the technology and explore its practical applications. Through awareness programmes, learning resources and tailored training, we aim to make AI more accessible to individuals, professionals and business teams.",
  book: {
    title: "AI for Everyday Life: The Essential Guide to Understanding, Using, and Thriving with AI",
    author: "Sabin John",
    publisher: "Winco Books",
    text: "An introductory learning resource for readers beginning their journey with artificial intelligence. It may be used as a recommended reading resource alongside suitable introductory training programmes.",
  },
};
