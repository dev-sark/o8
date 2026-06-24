import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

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

interface Content {
  slots: Record<string, SlotEntry>;
  reel: ReelSetting | null;
}

interface MediaState extends Content {
  loading: boolean;
}

const MediaContext = createContext<MediaState>({
  slots: {},
  reel: null,
  loading: true,
});

/**
 * Fetches owner-assigned media (and reel override) once on mount and exposes
 * it to the page. The public page renders whatever the owner uploaded via
 * /admin; until then, the in-code placeholders/defaults show.
 */
export function MediaProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<MediaState>({
    slots: {},
    reel: null,
    loading: true,
  });

  useEffect(() => {
    let alive = true;
    fetch("/api/media")
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error("fetch failed"))))
      .then((c: Content) => {
        if (alive)
          setState({ slots: c.slots ?? {}, reel: c.reel ?? null, loading: false });
      })
      .catch(() => {
        if (alive) setState((s) => ({ ...s, loading: false }));
      });
    return () => {
      alive = false;
    };
  }, []);

  return (
    <MediaContext.Provider value={state}>{children}</MediaContext.Provider>
  );
}

/** Media assigned to a slot, or null if the owner hasn't set one. */
export function useSlot(slotId?: string): SlotEntry | null {
  const ctx = useContext(MediaContext);
  return slotId ? ctx.slots[slotId] ?? null : null;
}

/** Owner-set showreel override, or null to fall back to siteConfig. */
export function useReelOverride(): ReelSetting | null {
  return useContext(MediaContext).reel;
}
