import { NextResponse } from "next/server";
import { getServerSupabase, isSupabaseConfigured } from "@/lib/supabase";

export const runtime = "nodejs";

/**
 * Optional: stores a copy of each RSVP in Supabase so the family can see a list in /admin.
 * The WhatsApp message is the primary RSVP channel; this endpoint never blocks it.
 * Uses ONLY the public anon key – the insert is permitted by a narrow RLS policy (supabase/schema.sql).
 */
export async function POST(req: Request) {
  if (!isSupabaseConfigured) {
    return NextResponse.json({ ok: true, stored: false, reason: "demo-mode" });
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "invalid-json" }, { status: 400 });
  }

  const b = body as Record<string, unknown>;
  const name = typeof b.name === "string" ? b.name.trim().slice(0, 120) : "";
  const phone = typeof b.phone === "string" ? b.phone.replace(/\D/g, "").slice(0, 15) : "";
  const guests = Number(b.guests);
  const events = Array.isArray(b.events) ? b.events.filter((e): e is string => typeof e === "string").slice(0, 10).map((e) => e.slice(0, 80)) : [];
  const message = typeof b.message === "string" ? b.message.trim().slice(0, 500) : "";

  if (name.length < 2 || phone.length < 10 || !Number.isInteger(guests) || guests < 1 || guests > 20) {
    return NextResponse.json({ ok: false, error: "invalid-input" }, { status: 422 });
  }

  const sb = getServerSupabase();
  if (!sb) return NextResponse.json({ ok: true, stored: false });

  const { error } = await sb.from("rsvps").insert({ name, phone, guests, events, message: message || null });
  if (error) return NextResponse.json({ ok: false, error: "db-error" }, { status: 502 });
  return NextResponse.json({ ok: true, stored: true });
}
