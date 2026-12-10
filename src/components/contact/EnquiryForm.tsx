"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check } from "lucide-react";
import { CURRENCIES, FORM_SERVICES } from "@/data/content";
import { SITE } from "@/data/site";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

type Errors = Partial<Record<"name" | "email" | "country" | "services" | "message" | "consent", string>>;

const field =
  "w-full rounded-2xl border border-white/12 bg-bg/40 px-5 py-4 text-[1rem] text-fg placeholder:text-fg/30 outline-none transition-all focus:border-mint/60 focus:bg-bg/70 focus:shadow-[0_0_0_4px_rgb(var(--mint)/.12)]";

/**
 * Project enquiry form — validates inputs and opens WhatsApp with a pre-filled enquiry message.
 */
export function EnquiryForm() {
  const [whatsappUrl, setWhatsappUrl] = useState<string | null>(null);
  const [errors, setErrors] = useState<Errors>({});
  const [services, setServices] = useState<string[]>([]);

  const toggleService = (s: string) =>
    setServices((cur) => (cur.includes(s) ? cur.filter((x) => x !== s) : [...cur, s]));

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const get = (k: string) => String(fd.get(k) ?? "").trim();

    // --- validation ---
    const errs: Errors = {};
    if (!get("name")) errs.name = "Please enter your full name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(get("email"))) errs.email = "Please enter a valid business email address.";
    if (!get("country")) errs.country = "Please tell us your country or region.";
    if (services.length === 0) errs.services = "Select at least one service.";
    if (get("message").length < 10) errs.message = "Please briefly describe your project.";
    if (!fd.get("consent")) errs.consent = "Please accept the Privacy Policy to continue.";
    setErrors(errs);
    if (Object.keys(errs).length) {
      form.querySelector<HTMLElement>(`[data-field="${Object.keys(errs)[0]}"]`)?.focus();
      return;
    }

    const lines = [
      "*New Project Enquiry — WinAura Technologies*",
      "",
      `*Name:* ${get("name")}`,
      `*Email:* ${get("email")}`,
      get("company") ? `*Company:* ${get("company")}` : "",
      `*Country / Region:* ${get("country")}`,
      get("phone") ? `*Phone:* ${get("phone")}` : "",
      get("contactPref") ? `*Preferred Contact:* ${get("contactPref")}` : "",
      `*Services:* ${services.join(", ")}`,
      get("budget") ? `*Estimated Budget:* ${get("currency")} ${get("budget")}` : "",
      "",
      "*Project Description:*",
      get("message"),
    ].filter((line, idx, arr) => line !== "" || (idx > 0 && arr[idx - 1] !== ""));

    const url = `https://wa.me/${SITE.whatsappRaw}?text=${encodeURIComponent(lines.join("\n"))}`;
    setWhatsappUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <AnimatePresence mode="wait">
      {whatsappUrl ? (
        <motion.div key="ok" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass glass-strong flex min-h-[420px] flex-col items-start justify-center gap-6 rounded-[2rem] p-8 sm:p-12" role="status">
          <span className="grid h-16 w-16 place-items-center rounded-full bg-mint text-bg shadow-[0_0_50px_rgb(var(--mint)/.5)]"><Check className="h-8 w-8" strokeWidth={2.2} /></span>
          <h2 className="h2">Opening WhatsApp.</h2>
          <p className="lead max-w-lg">Your project enquiry is pre-filled and ready to send on WhatsApp. If it didn&apos;t open automatically, use the button below.</p>
          <div className="flex flex-wrap items-center gap-4">
            <Button href={whatsappUrl} external>Open WhatsApp</Button>
            <Button
              type="button"
              variant="glass"
              onClick={() => {
                setWhatsappUrl(null);
                setServices([]);
              }}
            >
              Send another enquiry
            </Button>
          </div>
        </motion.div>
      ) : (
        <motion.form key="form" onSubmit={onSubmit} noValidate className="glass rounded-[2rem] space-y-6 p-5 sm:p-10" exit={{ opacity: 0 }}>
          <div className="grid gap-6 sm:grid-cols-2">
            <Field label="Full name" required error={errors.name}>
              <input data-field="name" name="name" autoComplete="name" className={field} placeholder="Your name" />
            </Field>
            <Field label="Business email address" required error={errors.email}>
              <input data-field="email" name="email" type="email" autoComplete="email" className={field} placeholder="you@company.com" />
            </Field>
            <Field label="Company or organisation">
              <input name="company" autoComplete="organization" className={field} placeholder="Company name" />
            </Field>
            <Field label="Country or region" required error={errors.country}>
              <input data-field="country" name="country" autoComplete="country-name" className={field} placeholder="e.g. India" />
            </Field>
            <Field label="Phone number" hint="optional">
              <input name="phone" type="tel" autoComplete="tel" className={field} placeholder="+91 …" />
            </Field>
            <Field label="Preferred contact method or time" hint="optional">
              <input name="contactPref" className={field} placeholder="e.g. WhatsApp, evenings IST" />
            </Field>
          </div>

          {/* Multi-select services */}
          <fieldset>
            <legend className="mb-3 text-sm text-fg/75">Service of interest <span className="text-mint">*</span> <span className="text-fg/40">· select all that apply</span></legend>
            <div data-field="services" tabIndex={-1} className="flex flex-wrap gap-2.5">
              {FORM_SERVICES.map((s) => {
                const on = services.includes(s);
                return (
                  <button
                    key={s}
                    type="button"
                    aria-pressed={on}
                    onClick={() => toggleService(s)}
                    className={cn(
                      "rounded-full border px-4 py-2.5 text-sm transition-all duration-300",
                      on ? "border-mint bg-mint text-bg shadow-[0_0_24px_rgb(var(--mint)/.4)]" : "border-white/15 bg-white/[0.04] text-fg/75 hover:border-white/40"
                    )}
                  >
                    {s}
                  </button>
                );
              })}
            </div>
            <ErrorText>{errors.services}</ErrorText>
          </fieldset>

          <Field label="Brief project description" required error={errors.message}>
            <textarea data-field="message" name="message" rows={5} className={cn(field, "resize-y")} placeholder="What would you like to achieve?" />
          </Field>

          <Field label="Estimated budget" hint="optional">
            <div className="flex gap-3">
              <select name="currency" defaultValue={CURRENCIES[0]} className={cn(field, "!w-28 shrink-0 appearance-none")} aria-label="Currency">
                {CURRENCIES.map((c) => <option key={c} value={c} className="bg-bg">{c}</option>)}
              </select>
              <input name="budget" inputMode="numeric" className={cn(field, "min-w-0 flex-1")} placeholder="Amount" />
            </div>
          </Field>

          {/* Consent */}
          <div>
            <label className="flex cursor-pointer items-start gap-3 text-sm text-fg/70">
              <input data-field="consent" type="checkbox" name="consent" className="mt-1 h-4 w-4 shrink-0 accent-[rgb(148,197,242)]" />
              <span>
                I agree to the processing of my information as described in the{" "}
                <Link href="/legal#privacy" target="_blank" className="text-mint underline underline-offset-4">Privacy Policy</Link>. <span className="text-mint">*</span>
              </span>
            </label>
            <ErrorText>{errors.consent}</ErrorText>
          </div>

          <div className="flex flex-wrap items-center gap-5 pt-2">
            <Button type="submit">Send Project Enquiry</Button>
            <p className="text-xs text-fg/40">Fields marked * are required · opens WhatsApp.</p>
          </div>
        </motion.form>
      )}
    </AnimatePresence>
  );
}

/* ---- small helpers ---- */
function Field({ label, required, hint, error, children }: { label: string; required?: boolean; hint?: string; error?: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm text-fg/75">
        {label} {required && <span className="text-mint">*</span>} {hint && <span className="text-fg/40">· {hint}</span>}
      </span>
      {children}
      <ErrorText>{error}</ErrorText>
    </label>
  );
}
function ErrorText({ children }: { children?: string }) {
  if (!children) return null;
  return <p role="alert" className="mt-2 text-sm text-red-300">{children}</p>;
}
