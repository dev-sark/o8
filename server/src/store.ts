import { promises as fs } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const dataDir = join(dirname(fileURLToPath(import.meta.url)), "..", "data");
const file = join(dataDir, "media.json");

export interface SlotEntry {
  type: "image" | "video";
  url: string;
  publicId: string;
  resourceType: string;
  width?: number;
  height?: number;
  updatedAt: string;
}

export interface ReelSetting {
  url: string;
  orientation: "Landscape" | "Portrait";
}

export interface Content {
  /** slotId → assigned media (hero, about, g1..g8). */
  slots: Record<string, SlotEntry>;
  /** owner-set showreel link, overrides the in-code default. */
  reel: ReelSetting | null;
}

let cache: Content | null = null;

async function load(): Promise<Content> {
  if (cache) return cache;
  try {
    const raw = await fs.readFile(file, "utf8");
    const parsed = JSON.parse(raw) as Partial<Content>;
    cache = { slots: parsed.slots ?? {}, reel: parsed.reel ?? null };
  } catch {
    cache = { slots: {}, reel: null };
  }
  return cache;
}

async function persist(): Promise<void> {
  await fs.mkdir(dataDir, { recursive: true });
  await fs.writeFile(file, JSON.stringify(cache, null, 2));
}

export async function getContent(): Promise<Content> {
  return load();
}

export async function getSlot(id: string): Promise<SlotEntry | null> {
  const c = await load();
  return c.slots[id] ?? null;
}

export async function setSlot(id: string, entry: SlotEntry): Promise<SlotEntry> {
  const c = await load();
  c.slots[id] = entry;
  await persist();
  return entry;
}

export async function removeSlot(id: string): Promise<SlotEntry | null> {
  const c = await load();
  const existing = c.slots[id] ?? null;
  delete c.slots[id];
  await persist();
  return existing;
}

export async function setReel(reel: ReelSetting | null): Promise<ReelSetting | null> {
  const c = await load();
  c.reel = reel;
  await persist();
  return reel;
}
