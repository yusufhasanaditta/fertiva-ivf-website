"use server";

import { headers } from "next/headers";
import { z } from "zod";

export type FormState = {
  status: "idle" | "success" | "error";
  errors?: Partial<Record<"name" | "phone" | "email" | "age" | "consent", true>>;
  message?: "generic" | "rate";
  values?: Record<string, string>;
};

const schema = z.object({
  name: z.string().trim().min(2).max(100),
  // Bangladeshi and international numbers: digits, spaces, +, -, (), 7–20 characters.
  phone: z.string().trim().regex(/^\+?[0-9\s\-()]{7,20}$/),
  email: z.union([z.literal(""), z.string().trim().email().max(150)]),
  age: z.union([z.literal(""), z.coerce.number().int().min(18).max(60)]),
  applicant: z.string().max(80).optional(),
  trying: z.string().max(80).optional(),
  treatment: z.string().max(120).optional(),
  time: z.string().max(80).optional(),
  message: z.string().max(2000).optional(),
  consent: z.literal("on"),
  source: z.string().max(40).optional(),
  locale: z.enum(["en", "bn"]).optional(),
});

// Simple in-memory rate limit (per server instance): 5 submissions / 10 minutes / IP.
const hits = new Map<string, number[]>();
function rateLimited(ip: string) {
  const now = Date.now();
  if (hits.size > 5000) {
    for (const [key, times] of hits) if (now - times[times.length - 1] > 10 * 60_000) hits.delete(key);
  }
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60_000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 5;
}

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function submitBooking(_prev: FormState, formData: FormData): Promise<FormState> {
  const raw = Object.fromEntries(
    [...formData.entries()].filter(([, v]) => typeof v === "string") as [string, string][],
  );

  // Honeypot: bots fill hidden fields. Pretend success.
  if (raw.company) return { status: "success" };

  const h = await headers();
  const ip = h.get("x-forwarded-for")?.split(",")[0]?.trim() || h.get("x-real-ip") || "unknown";
  if (rateLimited(ip)) return { status: "error", message: "rate", values: raw };

  const parsed = schema.safeParse({ ...raw, email: raw.email ?? "", age: raw.age ?? "" });
  if (!parsed.success) {
    const errors: FormState["errors"] = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0] as keyof NonNullable<FormState["errors"]>;
      if (["name", "phone", "email", "age", "consent"].includes(key)) errors[key] = true;
    }
    return { status: "error", errors, values: raw };
  }

  const d = parsed.data;
  const rows: [string, string | number | undefined][] = [
    ["Name", d.name], ["Phone", d.phone], ["Email", d.email], ["Age", d.age], ["Registering as", d.applicant],
    ["Trying for", d.trying], ["Treatment", d.treatment], ["Best time", d.time], ["Message", d.message],
    ["Form", d.source], ["Language", d.locale],
  ];
  const text = rows.filter(([, v]) => v !== undefined && v !== "").map(([k, v]) => `${k}: ${v}`).join("\n");

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.BOOKING_TO_EMAIL;
  if (!apiKey || !to) {
    // No email provider configured (e.g. local development): log so nothing is lost silently.
    console.info("[booking] New pre-registration (email not configured):\n" + text);
    return { status: "success" };
  }

  try {
    const { Resend } = await import("resend");
    const resend = new Resend(apiKey);
    const html = `<h2>New pre-registration — Fertiva IVF</h2><table cellpadding="6">${rows
      .filter(([, v]) => v !== undefined && v !== "")
      .map(([k, v]) => `<tr><td><b>${escapeHtml(k)}</b></td><td>${escapeHtml(String(v))}</td></tr>`)
      .join("")}</table>`;
    const { error } = await resend.emails.send({
      from: process.env.BOOKING_FROM_EMAIL ?? "Fertiva IVF Website <onboarding@resend.dev>",
      to: to.split(",").map((s) => s.trim()),
      replyTo: d.email || undefined,
      subject: `New pre-registration: ${d.name.replace(/[\r\n]/g, " ")}`,
      text,
      html,
    });
    if (error) throw new Error(error.message);
    return { status: "success" };
  } catch (err) {
    console.error("[booking] Failed to send email", err);
    return { status: "error", message: "generic", values: raw };
  }
}
