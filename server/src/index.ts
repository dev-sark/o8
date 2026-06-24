import "dotenv/config";
import express from "express";
import cors from "cors";
import bookingsRouter from "./routes/bookings.js";
import mediaRouter from "./routes/media.js";
import adminRouter from "./routes/admin.js";
import { mailEnabled } from "./mailer.js";
import { adminEnabled } from "./auth.js";
import { cloudinaryEnabled } from "./cloudinary.js";

const app = express();
const PORT = Number(process.env.PORT) || 3001;

app.use(
  cors({
    origin: process.env.CORS_ORIGIN?.split(",").map((s) => s.trim()) || true,
  })
);
app.use(express.json());

app.get("/api/health", (_req, res) => {
  res.json({
    ok: true,
    mail: mailEnabled(),
    admin: adminEnabled(),
    cloudinary: cloudinaryEnabled(),
  });
});

app.use("/api/bookings", bookingsRouter);
app.use("/api/media", mediaRouter);
app.use("/api/admin", adminRouter);

app.listen(PORT, () => {
  console.log(`O8 Media API listening on http://localhost:${PORT}`);
  if (!mailEnabled()) {
    console.log(
      "  ↳ RESEND_API_KEY not set — booking submissions will be logged, not emailed."
    );
  }
  if (!adminEnabled()) {
    console.log("  ↳ ADMIN_PASSWORD not set — the /admin panel is disabled.");
  } else if (!cloudinaryEnabled()) {
    console.log(
      "  ↳ Cloudinary not configured — admin login works but uploads will fail."
    );
  }
});
