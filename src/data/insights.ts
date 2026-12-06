// Insight articles. Add a new object to publish a new article – the list page,
// detail page, sitemap and related-articles block all update automatically.

export type Insight = {
  slug: string;
  title: string;
  tag: string;
  body: string;
};

export const INSIGHTS: Insight[] = [
  {
    slug: "how-ai-is-transforming-the-way-businesses-work",
    title: "How Artificial Intelligence Is Transforming the Way Businesses Work",
    tag: "AI",
    body: "AI is changing how businesses operate, make decisions and serve customers. It can support content creation, customer enquiries, data analysis and repetitive tasks, helping teams use their time more effectively. Its value, however, depends on choosing the right applications. Businesses should consider accuracy, privacy, security and human oversight before adopting AI. The best starting point is a genuine business need—not the technology itself. Used thoughtfully, AI can support people, improve processes and create room for more valuable work.",
  },
  {
    slug: "what-makes-a-business-website-effective",
    title: "What Makes a Business Website Effective?",
    tag: "Websites",
    body: "An effective website combines clear messaging, intuitive navigation, professional design and reliable performance. Visitors should quickly understand what a business offers and how to take the next step. Mobile usability, accessibility, page speed, useful content and a solid technical foundation all matter. Search optimisation helps people discover the site, while clear calls to action guide them towards enquiries, bookings or purchases. A website is not simply an online brochure; it is an important business and communication tool that needs regular attention.",
  },
  {
    slug: "seo-in-the-age-of-ai",
    title: "SEO in the Age of AI: How Search Is Changing",
    tag: "SEO",
    body: "Search is evolving as AI-powered experiences change how people discover and consume information. Keywords still matter, but visibility also depends on relevance, context, technical quality and genuinely useful content. Businesses should publish accurate information, organise pages clearly and demonstrate experience and credibility. Strong technical foundations—including mobile usability, secure connections and crawlability—remain essential. No single tactic guarantees visibility in AI-powered search. The priority is to become a useful, trustworthy and discoverable source for the audiences a business serves.",
  },
  {
    slug: "why-every-business-needs-a-digital-strategy",
    title: "Why Every Business Needs a Digital Strategy",
    tag: "Strategy",
    body: "Having digital tools is not the same as having a digital strategy. A strategy connects websites, marketing, social media, e-commerce and automation to clear business objectives. It begins with understanding the current digital presence, customer needs and available resources. Businesses can then set priorities, select suitable technologies and measure outcomes. Without direction, organisations risk investing in platforms that do not work together or deliver meaningful results. Digital progress comes from choosing the right tools and using them with purpose.",
  },
  {
    slug: "digital-publishing-new-ways-to-share-knowledge",
    title: "Digital Publishing: New Ways to Share Knowledge and Information",
    tag: "Publishing",
    body: "Digital publishing gives businesses, educators, authors and institutions new ways to share knowledge across geographical boundaries. E-books, EPUB files, digital magazines, interactive PDFs, reports and learning materials can make information easier to access and distribute. Professional publishing involves more than converting a document into a PDF: structure, typography, readability, layout, compatibility and distribution requirements all affect quality. The right format depends on the audience, purpose and channel. Well-produced digital publications help organisations communicate clearly and extend their content's reach.",
  },
  {
    slug: "business-automation-smarter-processes",
    title: "Business Automation: Turning Repetitive Work into Smarter Processes",
    tag: "Automation",
    body: "Automation can reduce the time spent on repetitive tasks such as organising information, sending reminders, processing enquiries and preparing reports. AI-enabled tools can extend these capabilities by classifying requests, extracting information and supporting customer communication. Successful automation begins with understanding and improving the existing workflow. Automating a poorly designed process can accelerate the problem. Businesses should assess value, reliability, security and the need for human oversight. The goal is not to remove people from business, but to give them more time for work that requires judgement and personal interaction.",
  },
  {
    slug: "digital-marketing-reaching-the-right-audience",
    title: "Digital Marketing: Reaching the Right Audience",
    tag: "Marketing",
    body: "Digital marketing helps businesses connect with audiences through search, social media, content, email and online advertising. Each channel serves a different purpose: SEO supports organic discovery, paid campaigns create targeted reach, social media encourages engagement and useful content builds credibility. An effective strategy starts with clear objectives and an understanding of the audience, not an attempt to use every platform. Assess performance through relevant measures such as enquiries, conversions, acquisition costs and campaign returns. The aim is meaningful engagement that supports business growth.",
  },
];

export const getInsight = (slug: string) => INSIGHTS.find((i) => i.slug === slug);

// Rough reading time (200 wpm) – shown on cards
export const readTime = (text: string) => Math.max(1, Math.round(text.split(/\s+/).length / 200));
