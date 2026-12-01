import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { createClient } from "npm:@supabase/supabase-js@2";
import { Resend } from "npm:resend@2.0.0";

const resend = new Resend(Deno.env.get("RESEND_API_KEY"));
const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);

const ALLOWED_ORIGINS = ["https://postadrop.com", "https://www.postadrop.com", "http://localhost:8080"];
const FROM = "Mars Express <info@cs.marsexpress.ae>";
const ADMIN_EMAIL = "admin@postadrop.com";
const MAX_PER_HOUR = 3;

// Server is the source of truth for prices. Keep in sync with src/pages/PricingPakistan.tsx (display only).
const PRICES: Record<string, Record<string, number>> = {
  pakistan: { express: 140, standard: 91, economy: 70 },
  india: { express: 140, standard: 91, economy: 70 },
};
const CITIES = ["Dubai", "Abu Dhabi", "Sharjah", "Ajman", "Fujairah", "Ras Al Khaimah", "Umm Al Quwain"];

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]!));
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^\+?[0-9\s\-()]{7,20}$/;

const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

function parse(body: any) {
  const d = {
    service: str(body?.service, 20).toLowerCase(),
    toCountry: str(body?.toCountry, 20).toLowerCase(),
    fromCity: str(body?.fromCity, 40),
    senderName: str(body?.senderName, 100),
    senderEmail: str(body?.senderEmail, 254).toLowerCase(),
    senderPhone: str(body?.senderPhone, 20),
    senderAddress: str(body?.senderAddress, 500),
    receiverName: str(body?.receiverName, 100),
    receiverEmail: str(body?.receiverEmail, 254).toLowerCase(),
    receiverPhone: str(body?.receiverPhone, 20),
    receiverAddress: str(body?.receiverAddress, 500),
    notes: str(body?.notes, 1000),
  };
  const price = PRICES[d.toCountry]?.[d.service];
  if (!price) return { error: "Invalid service or country" };
  if (!CITIES.includes(d.fromCity)) return { error: "Invalid city" };
  for (const k of ["senderName", "senderAddress", "receiverName", "receiverAddress"] as const)
    if (!d[k]) return { error: `Missing ${k}` };
  if (!EMAIL_RE.test(d.senderEmail)) return { error: "Invalid sender email" };
  if (d.receiverEmail && !EMAIL_RE.test(d.receiverEmail)) return { error: "Invalid receiver email" };
  if (!PHONE_RE.test(d.senderPhone) || !PHONE_RE.test(d.receiverPhone)) return { error: "Invalid phone" };
  return { d, price };
}

const row = (label: string, v: string) => `<p><strong>${label}:</strong> ${esc(v) || "-"}</p>`;
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

serve(async (req: Request): Promise<Response> => {
  const origin = req.headers.get("origin") ?? "";
  const cors = {
    "Access-Control-Allow-Origin": ALLOWED_ORIGINS.includes(origin) ? origin : ALLOWED_ORIGINS[0],
    "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
    "Vary": "Origin",
  };
  const json = (status: number, body: unknown) =>
    new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json", ...cors } });

  if (req.method === "OPTIONS") return new Response(null, { headers: cors });
  if (req.method !== "POST") return json(405, { success: false, error: "Method not allowed" });
  if (!ALLOWED_ORIGINS.includes(origin)) return json(403, { success: false, error: "Forbidden" });

  let body: any;
  try { body = await req.json(); } catch { return json(400, { success: false, error: "Invalid JSON" }); }

  // Honeypot: real users never fill this hidden field. Pretend success so bots move on.
  if (body?.website) return json(200, { success: true });

  const parsed = parse(body);
  if ("error" in parsed) return json(400, { success: false, error: parsed.error });
  const { d, price } = parsed;

  // Limit abuse: same sender email can book at most MAX_PER_HOUR times per hour.
  const since = new Date(Date.now() - 3600_000).toISOString();
  const { count } = await db.from("bookings").select("id", { count: "exact", head: true })
    .eq("sender_email", d.senderEmail).gte("created_at", since);
  if ((count ?? 0) >= MAX_PER_HOUR) return json(429, { success: false, error: "Too many bookings, try later" });

  // Save first: the booking must never exist only as an email.
  const { data: booking, error: dbError } = await db.from("bookings").insert({
    service: d.service, price_aed: price, from_city: d.fromCity, to_country: d.toCountry,
    sender_name: d.senderName, sender_email: d.senderEmail, sender_phone: d.senderPhone, sender_address: d.senderAddress,
    receiver_name: d.receiverName, receiver_email: d.receiverEmail || null, receiver_phone: d.receiverPhone,
    receiver_address: d.receiverAddress, notes: d.notes || null,
  }).select("id").single();
  if (dbError || !booking) {
    console.error("booking insert failed:", dbError?.message);
    return json(500, { success: false, error: "Could not save booking" });
  }

  const ref = booking.id.slice(0, 8);
  const route = `${d.fromCity} to ${cap(d.toCountry)}`;
  const details = `${row("Service", cap(d.service))}${row("Price", `AED ${price}`)}${row("Route", route)}`;
  const people = (internal: boolean) => `
    <h3>Sender</h3>${row("Name", d.senderName)}${internal ? row("Email", d.senderEmail) : ""}${row("Phone", d.senderPhone)}${row("Address", d.senderAddress)}
    <h3>Receiver</h3>${row("Name", d.receiverName)}${internal ? row("Email", d.receiverEmail) : ""}${row("Phone", d.receiverPhone)}${row("Address", d.receiverAddress)}
    ${internal && d.notes ? row("Notes", d.notes) : ""}`;

  const [admin] = await Promise.allSettled([
    resend.emails.send({
      from: FROM, to: [ADMIN_EMAIL], reply_to: d.senderEmail,
      subject: `New Booking: ${route} (${ref})`,
      html: `<div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto"><h1>New Booking</h1>${details}${people(true)}</div>`,
    }),
    resend.emails.send({
      from: FROM, to: [d.senderEmail],
      subject: "Booking received - PostaDrop International Shipping",
      html: `<div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto">
        <h1 style="color:#2563eb">Booking received</h1>
        <p>Dear ${esc(d.senderName)}, thank you for choosing PostaDrop. Our team will contact you shortly to confirm pickup.</p>
        <p>Reference: ${ref}</p>${details}${people(false)}
        <p>Questions? WhatsApp <a href="https://wa.me/971554948975">+971 55 494 8975</a></p>
        <p>The PostaDrop Team</p></div>`,
    }),
  ]);
  const adminOk = admin.status === "fulfilled" && !admin.value.error;
  await db.from("bookings").update({ email_status: adminOk ? "sent" : "failed" }).eq("id", booking.id);
  if (!adminOk) console.error("admin email failed for booking", booking.id);

  // The booking is saved either way, so the customer sees success.
  return json(200, { success: true, reference: ref });
});
