// Privacy Policy & Terms of Service copy (draft – have it reviewed by a
// qualified legal professional before publication).

export type LegalSection = { heading?: string; text: string };

export const PRIVACY: { intro: string; sections: LegalSection[] } = {
  intro:
    "Winaura Technologies LLP respects your privacy and is committed to handling personal information responsibly. This policy explains, in general terms, how information may be collected and used when you visit our website or contact us.",
  sections: [
    { heading: "Information we may collect", text: "We may collect information you provide directly, such as your name, business email address, phone number, company name, country, project details and other information submitted through an enquiry form. Our website may also collect limited technical and usage information through server logs, cookies or analytics tools, depending on the configuration of the website." },
    { heading: "How we use information", text: "We may use the information to respond to enquiries, discuss or deliver requested services, communicate about projects, maintain website security, understand website usage and improve our services and user experience." },
    { heading: "Sharing and service providers", text: "We do not sell personal information. Information may be processed by service providers supporting website hosting, form delivery, analytics, communications or project delivery, where required for those purposes. We may also disclose information where required by applicable law." },
    { heading: "Cookies and analytics", text: "The website may use cookies or similar technologies for essential functionality, security, preferences and analytics. The final website should identify the tools actually in use and provide appropriate consent or preference controls where required." },
    { heading: "Data security and retention", text: "We take reasonable measures appropriate to the nature of the information to protect it against unauthorised access, loss or misuse. Information is retained only for as long as reasonably necessary for the purpose for which it was collected, subject to legal and operational requirements." },
    { heading: "Your choices and contact", text: "Subject to applicable law, you may request access to, correction of or deletion of personal information we hold about you. For privacy-related enquiries, contact Winaura Technologies through the business contact details published on this website." },
  ],
};

export const TERMS: { intro: string; sections: LegalSection[] } = {
  intro:
    "By accessing or using this website, you agree to use it lawfully and not to interfere with its operation, security or availability. The website content is provided for general information about Winaura Technologies LLP and its services.",
  sections: [
    { heading: "Website information", text: "We take reasonable care in preparing website information, but service descriptions, availability, technologies and indicative prices may change. Website content does not constitute a binding offer or project commitment." },
    { heading: "Project agreements", text: "The scope, deliverables, fees, payment schedule, timelines, revisions, ownership arrangements, support and other conditions for a service engagement will be set out in a separate proposal, quotation or agreement accepted by the client." },
    { heading: "Intellectual property", text: "Unless otherwise stated, website text, graphics, branding and other materials are protected by applicable intellectual property laws. You may not reproduce or use them commercially without permission. Rights in commissioned deliverables will be governed by the relevant project agreement. Third-party software, fonts, images and other licensed materials remain subject to their respective licence terms." },
    { heading: "Third-party services and links", text: "The website may refer to or link to third-party platforms and services. Those services are governed by their own terms and privacy policies. Winaura Technologies is not responsible for the content or operation of third-party websites." },
    { heading: "Liability and governing law", text: "To the extent permitted by applicable law, Winaura Technologies LLP is not liable for losses arising solely from reliance on general website information or the unavailability of third-party services. These terms are governed by the laws of India, subject to applicable jurisdiction." },
  ],
};
