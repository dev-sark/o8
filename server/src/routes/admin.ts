import { Router } from "express";
import multer from "multer";
import {
  adminEnabled,
  passwordMatches,
  requireAuth,
  signToken,
} from "../auth.js";
import {
  cloudinaryEnabled,
  destroyAsset,
  uploadBuffer,
} from "../cloudinary.js";
import { getSlot, removeSlot, setReel, setSlot } from "../store.js";
import { isSlotId } from "../slots.js";

const router = Router();

// In-memory upload; 100 MB cap (Cloudinary free-tier video limit).
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 100 * 1024 * 1024 },
});

// --- login ---
router.post("/login", (req, res) => {
  if (!adminEnabled()) {
    return res
      .status(503)
      .json({ error: "Admin login is not configured on the server." });
  }
  const password = (req.body ?? {}).password;
  if (typeof password !== "string" || !passwordMatches(password)) {
    return res.status(401).json({ error: "Incorrect password." });
  }
  res.json({ token: signToken() });
});

// --- validate an existing session token ---
router.get("/session", requireAuth, (_req, res) => {
  res.json({ ok: true, cloudinary: cloudinaryEnabled() });
});

// --- upload / replace a slot's media ---
router.post("/media/:slotId", requireAuth, upload.single("file"), async (req, res) => {
  const { slotId } = req.params;
  if (!isSlotId(slotId)) {
    return res.status(400).json({ error: "Unknown slot." });
  }
  if (!cloudinaryEnabled()) {
    return res
      .status(503)
      .json({ error: "Cloudinary is not configured on the server." });
  }
  if (!req.file) {
    return res.status(400).json({ error: "No file uploaded." });
  }

  try {
    const previous = await getSlot(slotId);
    const result = await uploadBuffer(req.file.buffer);
    const entry = { ...result, updatedAt: new Date().toISOString() };
    await setSlot(slotId, entry);

    // Best-effort cleanup of the asset we just replaced.
    if (previous) {
      destroyAsset(previous.publicId, previous.resourceType).catch(() => {});
    }
    res.status(201).json(entry);
  } catch (err) {
    console.error("[admin] upload failed:", err);
    res.status(502).json({ error: "Upload failed. Please try again." });
  }
});

// --- clear a slot ---
router.delete("/media/:slotId", requireAuth, async (req, res) => {
  const { slotId } = req.params;
  if (!isSlotId(slotId)) {
    return res.status(400).json({ error: "Unknown slot." });
  }
  const removed = await removeSlot(slotId);
  if (removed) {
    destroyAsset(removed.publicId, removed.resourceType).catch(() => {});
  }
  res.json({ ok: true });
});

// --- set / clear the showreel link ---
router.put("/reel", requireAuth, async (req, res) => {
  const body = req.body ?? {};
  const url = typeof body.url === "string" ? body.url.trim() : "";
  if (!url) {
    await setReel(null);
    return res.json(null);
  }
  const orientation =
    body.orientation === "Portrait" ? "Portrait" : "Landscape";
  const reel = await setReel({ url, orientation });
  res.json(reel);
});

export default router;
