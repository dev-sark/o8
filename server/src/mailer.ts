import { Resend } from "resend";
import type { Booking } from "./routes/bookings.js";

let client: Resend | null = null;

/** True when a Resend API key is configured. */
export function mailEnabled(): boolean {
  return Boolean(process.env.RESEND_API_KEY);
}

function getClient(): Resend {
  if (!client) {
    client = new Resend(process.env.RESEND_API_KEY);
  }
  return client;
}

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

/**
 * Email a booking notification via Resend.
 * Throws if Resend is configured but the send fails.
 */
export async function sendBookingEmail(b: Booking): Promise<void> {
  const rows: [string, string | undefined][] = [
    ["Name", b.name],
    ["Phone", b.phone],
    ["Email", b.email],
    ["Service", b.service],
    ["Event date", b.date],
    ["Location", b.location],
    ["Message", b.message],
  ];

  const present = rows.filter(([, v]) => v);
  const text = present.map(([k, v]) => `${k}: ${v}`).join("\n");
  const html = `
    <h2 style="font-family:sans-serif">New booking request — O8 Media</h2>
    <table style="font-family:sans-serif;border-collapse:collapse">
      ${present
        .map(
          ([k, v]) =>
            `<tr><td style="padding:4px 12px 4px 0;color:#888">${k}</td><td style="padding:4px 0"><strong>${escapeHtml(
              String(v)
            )}</strong></td></tr>`
        )
        .join("")}
    </table>`;

  // Resend's "from" must be an address on a domain you've verified
  // (use onboarding@resend.dev for testing — it only delivers to your
  // own account email).
  const from = process.env.BOOKING_FROM || "O8 Media <onboarding@resend.dev>";
  const to = (process.env.BOOKING_TO || "").split(",").map((s) => s.trim());

  const { error } = await getClient().emails.send({
    from,
    to,
    subject: `New booking: ${b.service} — ${b.name}`,
    text,
    html,
    ...(b.email ? { replyTo: b.email } : {}),
  });

  if (error) {
    throw new Error(error.message || "Resend send failed");
  }
}
