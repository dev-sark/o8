/** Canonical fillable slot IDs, shared by the admin upload validation. */
export const SLOT_IDS = [
  "hero",
  "about",
  "g1",
  "g2",
  "g3",
  "g4",
  "g5",
  "g6",
  "g7",
  "g8",
] as const;

export type SlotId = (typeof SLOT_IDS)[number];

export function isSlotId(id: string): id is SlotId {
  return (SLOT_IDS as readonly string[]).includes(id);
}
