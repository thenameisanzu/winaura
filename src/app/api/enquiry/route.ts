import { NextResponse } from "next/server";

// Simple in-memory rate limit (per server instance): 5 enquiries / 10 min / IP.
// For production at scale, replace with Upstash/Redis or Vercel KV.
const hits = new Map<string, number[]>();
const LIMIT = 5;
const WINDOW = 10 * 60 * 1000;

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function POST(req: Request) {
  // ---- rate limit ----
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW);
  if (recent.length >= LIMIT) {
    return NextResponse.json({ error: "Too many enquiries. Please try again in a few minutes." }, { status: 429 });
  }
  hits.set(ip, [...recent, now]);

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  // ---- spam checks: honeypot filled, or submitted impossibly fast ----
  // Respond with success so bots don't learn they were detected.
  if (body.website || (typeof body.elapsed === "number" && body.elapsed < 2500)) {
    return NextResponse.json({ ok: true });
  }

  // ---- validation ----
  const str = (v: unknown, max = 2000) => (typeof v === "string" ? v.trim().slice(0, max) : "");
  const name = str(body.name, 120);
  const email = str(body.email, 200);
  const country = str(body.country, 120);
  const message = str(body.message, 5000);
  const services = Array.isArray(body.services) ? body.services.map((s) => str(s, 100)).filter(Boolean).slice(0, 10) : [];

  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) || !country || !message || services.length === 0) {
    return NextResponse.json({ error: "Please complete all required fields." }, { status: 400 });
  }

  const rows: [string, string][] = [
    ["Name", name],
    ["Email", email],
    ["Company", str(body.company, 200)],
    ["Country / region", country],
    ["Phone", str(body.phone, 40)],
    ["Services", services.join(", ")],
    ["Budget", [str(body.currency, 12), str(body.budget, 40)].filter(Boolean).join(" ")],
    ["Preferred contact", str(body.contactPref, 200)],
    ["Project", message],
  ];

  // ---- delivery via Resend (https://resend.com) ----
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.ENQUIRY_TO || "winauratech@gmail.com";
  const from = process.env.ENQUIRY_FROM || "Winaura Website <onboarding@resend.dev>";

  if (!apiKey) {
    // Not configured. In dev, log it so the form can be tested; in production fail loudly
    // so a lead is never silently lost.
    if (process.env.NODE_ENV !== "production") {
      console.log("\n[enquiry – RESEND_API_KEY not set, logging only]\n", rows.map(([k, v]) => `${k}: ${v}`).join("\n"), "\n");
      return NextResponse.json({ ok: true });
    }
    console.error("RESEND_API_KEY is not configured – enquiry could not be delivered.");
    return NextResponse.json({ error: "Our enquiry form is temporarily unavailable. Please email winauratech@gmail.com directly." }, { status: 503 });
  }

  const html = `<div style="font-family:system-ui,sans-serif"><h2>New project enquiry</h2><table cellpadding="8" style="border-collapse:collapse">${rows
    .filter(([, v]) => v)
    .map(([k, v]) => `<tr><td style="color:#666;vertical-align:top"><b>${k}</b></td><td>${escapeHtml(v).replace(/\n/g, "<br>")}</td></tr>`)
    .join("")}</table></div>`;

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from, to: [to], reply_to: email, subject: `New enquiry from ${name} – ${services[0]}`, html }),
    });
    if (!res.ok) throw new Error(await res.text());
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Enquiry email failed:", err);
    return NextResponse.json({ error: "We couldn't submit your enquiry just now. Please try again, or email winauratech@gmail.com." }, { status: 502 });
  }
}
