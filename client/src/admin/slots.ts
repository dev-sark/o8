import { gallery } from "../data/content";

export interface AdminSlot {
  id: string;
  label: string;
  hint: string;
}

/** The fillable slots shown in the admin dashboard (must match server SLOT_IDS). */
export const ADMIN_SLOTS: AdminSlot[] = [
  {
    id: "hero",
    label: "Hero media",
    hint: "Main hero image or video — autoplays muted & looped.",
  },
  {
    id: "about",
    label: "About portrait",
    hint: "Behind-the-lens portrait (image or video).",
  },
  ...gallery.map((g) => ({
    id: g.id,
    label: `Gallery — ${g.tag}`,
    hint: `${g.cat} grid item`,
  })),
];
