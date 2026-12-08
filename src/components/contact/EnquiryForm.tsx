"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Loader2, AlertCircle } from "lucide-react";
import { CONTACT, CURRENCIES, FORM_SERVICES } from "@/data/content";
import { Button } from "@/components/ui/Button";
import { Glass } from "@/components/ui/Glass";
import { cn } from "@/lib/utils";

type Errors = Partial<Record<"name" | "email" | "country" | "services" | "message" | "consent", string>>;
type Status = "idle" | "submitting" | "success" | "error";

const field =
  "w-full rounded-2xl border border-white/12 bg-bg/40 px-5 py-4 text-[1rem] text-fg placeholder:text-fg/30 outline-none transition-all focus:border-mint/60 focus:bg-bg/70 focus:shadow-[0_0_0_4px_rgb(var(--mint)/.12)]";

/**
 * Project enquiry form.
 *  - client-side validation with inline messages
 *  - multi-select service chips
 *  - honeypot + minimum-fill-time spam protection (also re-checked on the server)
 *  - clear success and error states
 */
export function EnquiryForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Errors>({});
  const [services, setServices] = useState<string[]>([]);
  const [serverError, setServerError] = useState("");
  const openedAt = useRef(Date.now()); // used for the "too fast = bot" check

  const toggleService = (s: string) =>
    setServices((cur) => (cur.includes(s) ? cur.filter((x) => x !== s) : [...cur, s]));

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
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
      // focus the first invalid field for keyboard / screen-reader users
      form.querySelector<HTMLElement>(`[data-field="${Object.keys(errs)[0]}"]`)?.focus();
      return;
    }

    setStatus("submitting");
    setServerError("");
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: get("name"),
          email: get("email"),
          company: get("company"),
          country: get("country"),
          phone: get("phone"),
          services,
          message: get("message"),
          currency: get("currency"),
          budget: get("budget"),
          contactPref: get("contactPref"),
          website: get("website"), // honeypot – must stay empty
          elapsed: Date.now() - openedAt.current,
        }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || CONTACT.error);
      }
      setStatus("success");
    } catch (err) {
      setServerError(err instanceof Error ? err.message : CONTACT.error);
      setStatus("error");
    }
  }

  return (
    <AnimatePresence mode="wait">
      {status === "success" ? (
        <motion.div key="ok" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass glass-strong flex min-h-[420px] flex-col items-start justify-center gap-6 rounded-[2rem] p-8 sm:p-12" role="status">
          <span className="grid h-16 w-16 place-items-center rounded-full bg-mint text-bg shadow-[0_0_50px_rgb(var(--mint)/.5)]"><Check className="h-8 w-8" strokeWidth={2.2} /></span>
          <h2 className="h2">Enquiry received.</h2>
          <p className="lead max-w-lg">{CONTACT.success}</p>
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

          {/* Honeypot: hidden from humans, bots tend to fill it */}
          <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
            <label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
          </div>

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

          {/* Server error */}
          {status === "error" && (
            <div role="alert" className="flex items-start gap-3 rounded-2xl border border-red-400/40 bg-red-500/10 p-4 text-sm text-red-200">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" /> {serverError || CONTACT.error}
            </div>
          )}

          <div className="flex flex-wrap items-center gap-5 pt-2">
            <Button type="submit" disabled={status === "submitting"}>
              {status === "submitting" ? (<><Loader2 className="h-4 w-4 animate-spin" /> Sending…</>) : "Send Project Enquiry"}
            </Button>
            <p className="text-xs text-fg/40">Fields marked * are required.</p>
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
