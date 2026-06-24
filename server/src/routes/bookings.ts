import { Router, type Request, type Response } from "express";
import { mailEnabled, sendBookingEmail } from "../mailer.js";

export interface Booking {
  name: string;
  phone: string;
  service: string;
  email?: string;
  date?: string;
  location?: string;
  message?: string;
}

const router = Router();

function clean(v: unknown): string {
  return typeof v === "string" ? v.trim() : "";
}

router.post("/", async (req: Request, res: Response) => {
  const body = (req.body ?? {}) as Record<string, unknown>;

  const booking: Booking = {
    name: clean(body.name),
    phone: clean(body.phone),
    service: clean(body.service),
    email: clean(body.email) || undefined,
    date: clean(body.date) || undefined,
    location: clean(body.location) || undefined,
    message: clean(body.message) || undefined,
  };

  // Server-side validation mirrors the client form.
  const missing = (["name", "phone", "service"] as const).filter(
    (k) => !booking[k]
  );
  if (missing.length) {
    return res
      .status(400)
      .json({ error: `Missing required field(s): ${missing.join(", ")}` });
  }

  try {
    if (mailEnabled()) {
      await sendBookingEmail(booking);
    } else {
      // No Resend key configured — log so local dev still "works".
      console.warn(
        "[bookings] RESEND_API_KEY not set; logging booking instead of emailing:"
      );
      console.warn(JSON.stringify(booking, null, 2));
    }
    return res.status(201).json({ ok: true });
  } catch (err) {
    console.error("[bookings] failed to send email:", err);
    return res
      .status(502)
      .json({ error: "Could not send your request right now. Please try again or call us." });
  }
});

export default router;
