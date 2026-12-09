import { randomUUID } from "node:crypto";
import { z } from "zod";

/*
  Project brief endpoint (the form in #start on the homepage).
  - With JS, public/site.js posts JSON and reads { ok } or { error, field? }.
  - Without JS, the form posts urlencoded: success is a 303 to /#brief-sent (site.css shows the confirmation via
    :target); a failure answers with a small page pointing to the email fallback.
  - Fails closed: on Vercel, if email isn't configured, the visitor sees the failure panel (with the email
    address) rather than a success nobody will ever read. Locally it logs the id and succeeds.
  - Logs a short id and the needs only. Never the message, name or email.
*/

export const runtime = "nodejs";

const CONTACT = "info@coastalvanguard.com";
const NEEDS = {
  clinic: "Clinic or patient data",
  ordering: "Orders, pricing or commissions",
  automation: "Manual work between tools",
  web: "Websites and SEO",
} as const;
type Need = keyof typeof NEEDS;

const singleLine = /^[^\r\n]*$/;
const briefSchema = z.object({
  needs: z.array(z.enum(Object.keys(NEEDS) as [Need, ...Need[]])).max(4),
  message: z.string().trim().min(20).max(2000),
  site: z.string().trim().max(253).regex(/^\S*$/),
  name: z.string().trim().min(1).max(120).regex(singleLine),
  email: z.email().max(254),
});
type Field = keyof z.infer<typeof briefSchema>;

// Best-effort abuse limits, per server instance: 5 briefs per IP per 10 minutes, 100 a day overall.
const hits = new Map<string, number[]>();
let today = "";
let todayCount = 0;
function rateLimited(ip: string): boolean {
  const now = Date.now();
  const day = new Date(now).toISOString().slice(0, 10);
  if (day !== today) {
    today = day;
    todayCount = 0;
  }
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60_000);
  if (recent.length >= 5 || todayCount >= 100) return true;
  recent.push(now);
  if (hits.size > 5000) hits.clear();
  hits.set(ip, recent);
  todayCount += 1;
  return false;
}

const escapeHtml = (v: string) =>
  v.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");

type Outcome = { ok: true } | { error: "invalid" | "rejected" | "too_large" | "unsupported" | "rate" | "unavailable" | "send"; field?: Field };

function failPage(): string {
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex"><title>Your brief didn't send | Coastal Vanguard</title></head>
<body style="font:16px/1.5 system-ui,sans-serif;max-width:36rem;margin:15vh auto;padding:0 1.5rem;color:#1b1f24;background:#f5f6f8">
<h1 style="font-size:1.75rem;line-height:1.2">Your brief didn't send.</h1>
<p>Go back to try again (your browser usually keeps what you typed), or email it to <a href="mailto:${CONTACT}?subject=Project%20brief">${CONTACT}</a>.</p>
<p><a href="/#start">Back to the form</a></p></body></html>`;
}

function reply(asJson: boolean, status: number, outcome: Outcome): Response {
  const headers = { "cache-control": "no-store" };
  if (asJson) return Response.json(outcome, { status, headers });
  if ("ok" in outcome) return new Response(null, { status: 303, headers: { ...headers, location: "/#brief-sent" } });
  return new Response(failPage(), { status, headers: { ...headers, "content-type": "text/html; charset=utf-8" } });
}

export async function POST(req: Request): Promise<Response> {
  const id = randomUUID().slice(0, 8);
  const type = req.headers.get("content-type") ?? "";
  const asJson = type.startsWith("application/json");
  const asForm = type.startsWith("application/x-www-form-urlencoded");
  if (!asJson && !asForm) return reply(true, 415, { error: "unsupported" });

  // Same-origin posts only.
  const origin = req.headers.get("origin");
  const host = req.headers.get("x-forwarded-host") ?? req.headers.get("host");
  if (origin) {
    let originHost = "";
    try {
      originHost = new URL(origin).host;
    } catch {}
    if (!host || originHost !== host) return reply(asJson, 403, { error: "rejected" });
  }

  const raw = await req.text();
  if (raw.length > 16_384) return reply(asJson, 413, { error: "too_large" });

  let input: Record<string, unknown>;
  try {
    if (asJson) {
      const parsed: unknown = JSON.parse(raw);
      if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) throw new Error("not an object");
      input = parsed as Record<string, unknown>;
    } else {
      const p = new URLSearchParams(raw);
      input = {
        needs: p.getAll("need"),
        message: p.get("message") ?? "",
        site: p.get("site") ?? "",
        name: p.get("name") ?? "",
        email: p.get("email") ?? "",
        company_url: p.get("company_url") ?? "",
        ts: p.get("ts") ?? "",
      };
    }
  } catch {
    return reply(asJson, 400, { error: "invalid" });
  }

  // Bots: a filled honeypot, or a form sent within 2 seconds of the page loading.
  const trap = typeof input.company_url === "string" ? input.company_url.trim() : "";
  const loadedAt = Number(input.ts);
  if (trap || (Number.isFinite(loadedAt) && loadedAt > 0 && Date.now() - loadedAt < 2000)) {
    console.info("[brief]", id, "rejected: bot check");
    return reply(asJson, 400, { error: "rejected" });
  }

  const ip = (req.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || "unknown";
  if (rateLimited(ip)) {
    console.info("[brief]", id, "rejected: rate limit");
    return reply(asJson, 429, { error: "rate" });
  }

  const result = briefSchema.safeParse({
    needs: Array.isArray(input.needs) ? input.needs : [],
    message: String(input.message ?? ""),
    site: String(input.site ?? ""),
    name: String(input.name ?? ""),
    email: String(input.email ?? "").trim(),
  });
  if (!result.success) {
    const field = result.error.issues[0]?.path[0] as Field | undefined;
    return reply(asJson, 400, { error: "invalid", field });
  }
  const brief = result.data;
  const needs = brief.needs.map((n) => NEEDS[n]);

  const key = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM;
  if (!key || !from) {
    if (process.env.VERCEL_ENV) {
      console.error("[brief]", id, "unavailable: RESEND_API_KEY or RESEND_FROM is not set");
      return reply(asJson, 503, { error: "unavailable" });
    }
    console.info("[brief]", id, "local dev, email not configured; needs:", brief.needs.join(",") || "none");
    return reply(asJson, 200, { ok: true });
  }

  const rows: [string, string][] = [
    ["Name", brief.name],
    ["Email", brief.email],
    ["Website", brief.site || "(not given)"],
    ["Needs", needs.join(", ") || "(none chosen)"],
  ];
  const html = `<h2 style="margin:0 0 16px">New project brief</h2>
${rows.map(([k, v]) => `<p style="margin:0 0 8px"><strong>${k}:</strong> ${escapeHtml(v)}</p>`).join("\n")}
<p style="margin:16px 0 4px"><strong>What they want to fix:</strong></p>
<p style="margin:0;white-space:pre-wrap">${escapeHtml(brief.message)}</p>
<p style="margin:24px 0 0;color:#667085;font-size:12px">Brief ${id}, from the form at coastalvanguard.com. Reply to this email to answer them directly.</p>`;
  const text = `New project brief\n\n${rows.map(([k, v]) => `${k}: ${v}`).join("\n")}\n\nWhat they want to fix:\n${brief.message}\n\nBrief ${id}`;

  try {
    const { Resend } = await import("resend");
    const { error } = await new Resend(key).emails.send({
      from,
      to: process.env.CONTACT_EMAIL || CONTACT,
      replyTo: brief.email,
      subject: `New project brief: ${needs.join(", ") || "General"}`,
      html,
      text,
    });
    if (error) {
      console.error("[brief]", id, "send failed:", error.name);
      return reply(asJson, 502, { error: "send" });
    }
  } catch (e) {
    console.error("[brief]", id, "send threw:", e instanceof Error ? e.name : "unknown");
    return reply(asJson, 502, { error: "send" });
  }

  console.info("[brief]", id, "sent; needs:", brief.needs.join(",") || "none");
  return reply(asJson, 200, { ok: true });
}
