import { AddressIcon, CallIcon, MailIcon, WebsiteIcon, WhatsAppIcon } from "@/components/ui/ContactIcons";
import { pageMeta } from "@/lib/seo";
import { CONTACT } from "@/data/content";
import { SITE } from "@/data/site";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Glass } from "@/components/ui/Glass";
import { EnquiryForm } from "@/components/contact/EnquiryForm";

export const metadata = pageMeta("/contact");

export default function ContactPage() {
  // Rows driven by data/site.ts
  const details: Array<{
    icon: typeof MailIcon;
    label: string;
    value?: string;
    href?: string;
    phones?: string[];
  }> = [
    { icon: MailIcon, label: "Email", value: SITE.email, href: `mailto:${SITE.email}` },
    { icon: CallIcon, label: "Phone", phones: [SITE.phone, SITE.phoneSecondary] },
    { icon: WhatsAppIcon, label: "WhatsApp", value: SITE.whatsapp, href: `https://wa.me/${SITE.whatsappRaw}` },
    { icon: WebsiteIcon, label: "Website", value: "winauraglobal.com", href: SITE.url },
    { icon: AddressIcon, label: "Address", value: SITE.address },
  ];

  return (
    <>
      <PageHero eyebrow="Contact" title="Let's talk about your *next* project." text={CONTACT.intro} />

      <Section className="!pt-4">
        <div className="container-x grid gap-6 lg:grid-cols-12">
          {/* details */}
          <aside className="lg:col-span-4">
            <Reveal>
              <Glass className="rounded-[2rem] p-6 sm:p-8 lg:sticky lg:top-28">
                <p className="label">Contact details</p>
                <p className="mt-6 text-2xl font-medium tracking-[-0.03em]">{SITE.legalName}</p>
                <p className="mt-2 text-sm text-fg/50">Working with clients in India and international markets</p>
                <ul className="mt-8 space-y-2">
                  {details.map((d) => {
                    const body = (
                      <>
                        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3">
                          <d.icon className="h-10 w-10" />
                        </span>
                        <span className="min-w-0">
                          <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-fg/40">{d.label}</span>
                          {d.phones ? (
                            <span className="mt-0.5 flex flex-col gap-0.5">
                              {d.phones.map((num) => (
                                <a
                                  key={num}
                                  href={`tel:${num.replace(/\s/g, "")}`}
                                  className="block text-[0.95rem] transition-colors hover:text-mint"
                                >
                                  {num}
                                </a>
                              ))}
                            </span>
                          ) : (
                            <span className="mt-0.5 block break-words text-[0.95rem]">{d.value}</span>
                          )}
                        </span>
                      </>
                    );
                    return (
                      <li key={d.label}>
                        {d.href ? (
                          <a href={d.href} target={d.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className="group flex items-center gap-4 rounded-2xl p-2 transition-colors hover:bg-white/[0.04]">{body}</a>
                        ) : (
                          <div className="group flex items-center gap-4 rounded-2xl p-2 transition-colors hover:bg-white/[0.04]">{body}</div>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </Glass>
            </Reveal>
          </aside>

          {/* form */}
          <div className="lg:col-span-8">
            <Reveal delay={0.1}>
              <p className="label mb-5 ml-2">Project enquiry form</p>
              <EnquiryForm />
            </Reveal>
          </div>
        </div>
      </Section>
    </>
  );
}
