import { NextResponse } from "next/server";
import { z } from "zod";
import { Resend } from "resend";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const BodySchema = z.object({
  email: z.string().email().max(254).transform((s) => s.toLowerCase().trim()),
  source: z.string().max(64).optional().default("landing"),
});

const NOTIFY_TO = "michael@dscvrapp.co";
const NOTIFY_FROM = process.env.WAITLIST_FROM ?? "dscvr waitlist <noreply@dscvrapp.co>";

export async function POST(req: Request) {
  let raw: unknown;
  try {
    raw = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "invalid_json" }, { status: 400 });
  }

  const parsed = BodySchema.safeParse(raw);
  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: "invalid_email" }, { status: 400 });
  }

  const { email, source } = parsed.data;
  const entry = {
    email,
    source,
    ts: new Date().toISOString(),
    ip: req.headers.get("x-forwarded-for") ?? req.headers.get("x-real-ip") ?? "unknown",
    ua: req.headers.get("user-agent")?.slice(0, 256) ?? null,
    referer: req.headers.get("referer") ?? null,
  };

  console.log("[waitlist]", JSON.stringify(entry));

  // ── Persist to Vercel KV ──────────────────────────────────────────────────
  // KV_REST_API_URL + KV_REST_API_TOKEN are auto-injected when a KV store is
  // connected to this project in the Vercel dashboard. If not yet connected,
  // this block is a no-op (gracefully skipped).
  let kvStored = false;
  if (process.env.KV_REST_API_URL && process.env.KV_REST_API_TOKEN) {
    try {
      const { kv } = await import("@vercel/kv");
      // Store in a sorted set keyed by timestamp score for easy export
      await kv.zadd("waitlist", {
        score: Date.now(),
        member: JSON.stringify(entry),
      });
      // Also maintain a simple count
      await kv.incr("waitlist:count");
      kvStored = true;
    } catch (e) {
      console.error("[waitlist] kv write failed", e);
    }
  }

  // ── Email via Resend ──────────────────────────────────────────────────────
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.warn("[waitlist] RESEND_API_KEY not set — email not delivered");
    return NextResponse.json({ ok: true, delivered: false, stored: kvStored });
  }

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from: NOTIFY_FROM,
      to: NOTIFY_TO,
      replyTo: email,
      subject: `dscvr waitlist · ${email}`,
      text: [
        `New waitlist signup`,
        ``,
        `Email:    ${email}`,
        `Source:   ${source}`,
        `Time:     ${entry.ts}`,
        `IP:       ${entry.ip}`,
        `Referer:  ${entry.referer ?? "n/a"}`,
        `Agent:    ${entry.ua ?? "n/a"}`,
        `KV:       ${kvStored ? "stored" : "skipped (no KV connected)"}`,
      ].join("\n"),
    });
    if (error) {
      console.error("[waitlist] resend error", error);
      return NextResponse.json({ ok: true, delivered: false, stored: kvStored });
    }
  } catch (e) {
    console.error("[waitlist] send threw", e);
    return NextResponse.json({ ok: true, delivered: false, stored: kvStored });
  }

  return NextResponse.json({ ok: true, delivered: true, stored: kvStored });
}

export async function GET() {
  return NextResponse.json({ ok: false, error: "method_not_allowed" }, { status: 405 });
}
