// Page copy that isn't tied to services: home, about, approach, packages,
// expertise, audiences, FAQ, form options.

export const HOME = {
  eyebrow: "Technology · Creativity · Intelligent solutions",
  title: "Your Partner in Digital Progress.",
  subtitle: "Technology, creativity and intelligent solutions for business",
  intro:
    "Winaura Technologies helps businesses build professional digital experiences, strengthen their online presence and use technology more effectively. From website development and digital marketing to branding, digital publishing and AI-enabled solutions, we bring the right capabilities together to support your business goals.",
  shapedTitle: "Digital solutions shaped around your business",
  shaped:
    "Every business has different goals, audiences and challenges. We begin by understanding what you want to achieve, then recommend practical digital solutions that fit your needs. Based in India and working with clients across markets, we value clear communication, thoughtful execution and dependable collaboration.",
  audiencesTitle: "Who we work with",
  audiencesText:
    "We work with startups, small and medium-sized businesses, professional firms, education and training providers, healthcare and wellness businesses, retail and e-commerce companies, hospitality organisations and established institutions. Whether your business is based in India or another market, we welcome enquiries that match our capabilities.",
};

export const AUDIENCES = [
  "Startups",
  "Small & medium businesses",
  "Professional firms",
  "Education & training",
  "Healthcare & wellness",
  "Retail & e-commerce",
  "Hospitality",
  "Established institutions",
];

export const WHY = [
  { title: "Business-first thinking", text: "Solutions shaped around your objectives, audience and requirements." },
  { title: "Integrated capabilities", text: "Technology, marketing and creative services working together." },
  { title: "Practical innovation", text: "Useful applications of AI and emerging technologies where they add value." },
  { title: "Clear collaboration", text: "Defined scope, deliverables, costs and communication." },
  { title: "Built for growth", text: "Attention to usability, performance and future requirements." },
];

export const PROCESS = [
  { title: "Discover", text: "Understand your business, audience, requirements and desired outcomes.", cmd: "discover --business --audience --goals", out: "requirements understood" },
  { title: "Plan", text: "Define scope, priorities, responsibilities, deliverables and timeline.", cmd: "plan --scope --deliverables --timeline", out: "roadmap agreed" },
  { title: "Create", text: "Design, develop or configure the agreed solution, with reviews at appropriate stages.", cmd: "create --design --develop --review", out: "solution built and reviewed" },
  { title: "Launch", text: "Test, refine and prepare the solution for release or handover.", cmd: "launch --test --refine --handover", out: "live and handed over" },
  { title: "Improve", text: "Provide agreed support and identify opportunities for further development.", cmd: "improve --support --next-steps", out: "growth opportunities identified" },
];

export const EXPECT = [
  "A clear discussion of your requirements",
  "A proposal with defined scope and deliverables",
  "Transparent communication about costs and timelines",
  "A collaborative review process",
  "Professional project execution",
  "Agreed handover and post-launch support",
];

export const ABOUT = {
  title: "Technology. Creativity. Partnership.",
  intro: [
    "Winaura Technologies LLP is a digital solutions company based in India, serving businesses and organisations in India and international markets. We combine website development, digital marketing, branding, digital publishing and AI-enabled solutions to help organisations strengthen their digital presence, communicate effectively and improve how they work.",
    "Our work begins with understanding your objectives, audience and operating context. We then bring together the right mix of technology, creativity and practical thinking to deliver solutions aligned with your needs.",
  ],
  practicalTitle: "A practical approach to digital progress",
  practical:
    "We bring together digital strategy, technology and creative execution. Rather than recommending tools or services simply because they are available, we focus on understanding the requirement, selecting an appropriate approach and delivering a solution that serves a clear purpose.",
  vision: "To be a trusted technology partner, helping businesses embrace innovation, discover new possibilities and achieve sustainable growth.",
  mission: "To make useful technology accessible through practical solutions, creative thinking and professional collaboration.",
  purpose: "To make the possibilities of technology meaningful and accessible, enabling businesses and people to achieve more.",
  philosophy:
    "Technology creates value when it solves real problems. We focus on understanding the challenge before recommending a solution, choosing tools and approaches for their usefulness rather than novelty.",
  values: [
    { title: "Innovation", text: "Exploring better ways to solve business challenges." },
    { title: "Integrity", text: "Working with honesty, transparency and accountability." },
    { title: "Excellence", text: "Maintaining quality in planning, design, development and delivery." },
    { title: "Partnership", text: "Listening, collaborating and focusing on client outcomes." },
    { title: "Creativity", text: "Combining imagination with practical thinking." },
    { title: "Evolution", text: "Learning continuously and adapting to a changing technology landscape." },
  ],
  commitment: ["Clear thinking.", "Thoughtful solutions.", "Dependable collaboration."],
};

export const PACKAGES = {
  intro:
    "The following packages provide starting points for common website requirements. Final pricing depends on scope, functionality, content, design complexity and integrations.",
  tiers: [
    {
      name: "Standard",
      price: "₹24,999",
      priceNote: "onwards",
      for: "Startups and small businesses",
      includes: [
        "Up to 10 pages",
        "Responsive design",
        "Contact forms and essential integrations",
        "Basic on-page SEO",
        "Social media integration",
        "Deployment",
      ],
      featured: false,
    },
    {
      name: "Premium",
      price: "₹39,999",
      priceNote: "onwards",
      for: "Growing businesses",
      includes: [
        "Up to 15 pages",
        "Customised UI/UX",
        "Enhanced functionality",
        "SEO optimisation",
        "Analytics integration",
        "Enhanced performance and security configuration",
      ],
      featured: true,
    },
    {
      name: "Enterprise",
      price: "Custom",
      priceNote: "quotation",
      for: "Complex or specialised requirements",
      includes: [
        "Custom development",
        "Advanced integrations",
        "E-commerce and business solutions",
        "Tailored functionality",
        "Dedicated project planning",
      ],
      featured: false,
    },
  ],
  notes: [
    "Hosting, domain registration, paid plugins, third-party subscriptions, advertising spend, ongoing maintenance, taxes and other external costs are additional where applicable, unless expressly included in the approved quotation.",
    "Package scope, page count, revision allowances, delivery schedule, payment milestones and handover arrangements will be confirmed in the project proposal or agreement.",
  ],
};

export const EXPERTISE = {
  intro:
    "We work with established platforms, modern development frameworks and intelligent digital tools to create practical solutions for modern businesses. We select technology based on each project's objectives, requirements and delivery context.",
  groups: [
    {
      title: "Web Development & Digital Platforms",
      text: "Tools and frameworks for responsive websites, content management and digital experiences.",
      items: ["WordPress", "HTML5, CSS3 and JavaScript", "React.js and Next.js", "PHP and MySQL", "Shopify", "Webflow", "Vercel"],
    },
    {
      title: "Artificial Intelligence & Automation",
      text: "AI platforms and automation tools that support content workflows, productivity and process improvement.",
      items: ["OpenAI ChatGPT", "Google Gemini", "Claude", "Microsoft Copilot", "AI-powered automation tools"],
    },
    {
      title: "Digital Marketing, SEO & Analytics",
      text: "Platforms for digital campaigns, search visibility, measurement and performance analysis.",
      items: ["Google Ads", "Meta Ads", "Google Analytics 4", "Google Tag Manager", "Google Search Console"],
    },
    {
      title: "Graphic Design & Creative Technologies",
      text: "Creative tools for visual identity, marketing materials and digital content.",
      items: ["Adobe Photoshop", "Adobe Illustrator", "Canva"],
    },
    {
      title: "Digital Publishing & Document Technologies",
      text: "Tools for editorial preparation, document production and digital publishing.",
      items: ["Adobe InDesign", "Microsoft Word", "Amazon Kindle Direct Publishing (KDP)"],
    },
  ],
  purposeTitle: "Technology with purpose",
  purpose:
    "We do not adopt technology for its own sake. We focus on choosing appropriate tools, applying them responsibly and continuing to learn as the digital landscape evolves.",
};

export const APPROACH = {
  title: "A clear process. A collaborative partnership.",
  intro:
    "Good digital work begins with a shared understanding of the objective, a defined scope and clear communication. Our process keeps each stage visible, from the first discussion to delivery and agreed follow-up support.",
  note: "The process will vary with project size and complexity. We will confirm scope, deliverables, responsibilities and timelines in the project proposal.",
};

export const FAQS = [
  { q: "Do you work with clients outside India?", a: "Yes. We welcome enquiries from international clients and can collaborate remotely using digital communication and project tools." },
  { q: "Can I engage you for one service only?", a: "Yes. You can choose an individual service or combine services to suit your requirements." },
  { q: "How do I start a project?", a: "Contact us with your objectives and requirements. We will review your enquiry, discuss the scope and provide a proposal covering deliverables, pricing and timelines." },
  { q: "How do you recommend the right solution?", a: "We consider your business goals, audience, existing digital presence, challenges and budget before recommending an approach." },
  { q: "How long does website development take?", a: "A standard business website may take around two to four weeks. More complex projects may take longer. We confirm the timeline after the scope is agreed." },
  { q: "Will I own and control my website?", a: "The project agreement will address ownership and access to domains, hosting, source files and third-party accounts. We aim to ensure clients retain appropriate access and control over their digital assets." },
  { q: "Can I update my website after launch?", a: "Where the chosen platform supports it, we provide content-management access and can offer basic guidance. Ongoing assistance can be arranged separately." },
  { q: "Can I request changes after launch?", a: "Yes. We will assess the requested changes and confirm any additional cost or timeline before proceeding." },
  { q: "How soon will SEO and advertising produce results?", a: "Results vary by market, competition, budget, website condition and campaign strategy. SEO generally takes time; paid advertising can generate visibility sooner but does not guarantee enquiries or sales." },
  { q: "Is advertising spend included in your fees?", a: "Generally, no. Payments to platforms such as Google and Meta are separate from our professional service fees and are based on your campaign budget." },
  { q: "Do you guarantee search rankings or campaign results?", a: "No. Search rankings and advertising outcomes depend on factors outside any provider's control. We use established practices, monitor performance and make data-informed improvements." },
  { q: "How are design ownership and revisions handled?", a: "The project agreement will set out rights to approved final deliverables, file formats and the number of included revisions. Third-party assets remain subject to their licences." },
  { q: "How are project costs and payments determined?", a: "Costs depend on scope, complexity, functionality and deliverables. Most projects require an advance payment, with the balance paid according to agreed milestones or a payment schedule." },
  { q: "Do you provide maintenance and support?", a: "Yes. Support may include updates, troubleshooting, backups, security checks and performance monitoring. Scope, duration and charges are agreed separately." },
  { q: "Can Winaura help our business adopt artificial intelligence?", a: "Yes. We help businesses identify practical AI opportunities, evaluate suitable tools and plan their adoption. Depending on your requirements, we can also assist with AI integration, workflow automation and responsible implementation." },
  { q: "Do you provide AI training for employees and business owners?", a: "Yes. We offer AI awareness and practical training programmes designed to help individuals, professionals and business teams understand AI tools and explore their applications in everyday work. Training can be tailored to the audience and organisational requirements." },
];

export const CONTACT = {
  title: "Let's talk about your next project.",
  intro:
    "Planning a website, strengthening your digital marketing, developing a brand or exploring AI and automation? Let us know what you want to achieve. We will review your enquiry and respond using the contact details you provide.",
  success:
    "Thank you for contacting Winaura Technologies. Your enquiry has been submitted. We will review it and get back to you using the contact details provided.",
  error:
    "Sorry, we couldn't submit your enquiry just now. Please try again, or email us directly at winauratech@gmail.com.",
};

// Options for the enquiry form
export const FORM_SERVICES = [
  "Website Design & Development",
  "Digital Marketing & Campaign Management",
  "SEO & Social Media",
  "Branding & Graphic Design",
  "Digital Publishing & Content Solutions",
  "AI Solutions & Intelligent Automation",
  "AI Training",
  "Not sure yet",
];
export const CURRENCIES = ["INR ₹", "USD $", "EUR €", "GBP £", "AED", "AUD $", "CAD $", "SGD $"];
