import { Router } from "express";
import { getContent } from "../store.js";

const router = Router();

// Public: the site reads this to render owner-assigned media + reel.
router.get("/", async (_req, res) => {
  res.json(await getContent());
});

export default router;
