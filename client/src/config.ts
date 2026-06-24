/* ============================================================
   Site configuration — the original design's editable "props"
   live here. Change these to retheme / re-point the site.
   ============================================================ */

export type HeroLayout = "Cinematic" | "Split";
export type ReelOrientation = "Landscape" | "Portrait";

/** Fillable media slots on the page. */
export type SlotId =
  | "hero"
  | "about"
  | "g1"
  | "g2"
  | "g3"
  | "g4"
  | "g5"
  | "g6"
  | "g7"
  | "g8";

export interface SiteConfig {
  /** Which hero treatment to render. Both are fully built. */
  heroLayout: HeroLayout;
  /** Brand accent (drives the --accent CSS variable). */
  accentColor: string;
  /** Link to the showreel — YouTube / Vimeo / Drive / Instagram / direct mp4. */
  reelUrl: string;
  /** Reel aspect for the lightbox. */
  reelOrientation: ReelOrientation;
  /** Cinematic hero: show the black letterbox bars. */
  letterbox: boolean;
  /** Show the "300+ / 8+ / 4K" stat row in the hero. */
  showStats: boolean;
  /**
   * Images/videos for each slot, served from `client/public/`. Drop a file in
   * that folder and reference it here by its root path, e.g. "/o8.mp4".
   * A .mp4/.webm/.mov path autoplays muted & looped; anything else renders as
   * an image. Any slot left out shows the placeholder.
   *   media: { hero: "/o8.mp4", about: "/portrait.jpg", g1: "/wedding.mp4" }
   */
  media: Partial<Record<SlotId, string>>;
  contact: {
    phone: string;
    phoneHref: string;
    email: string;
    socials: { label: string; href: string }[];
  };
}

export const siteConfig: SiteConfig = {
  heroLayout: "Split",
  accentColor: "#EE1C25",
  reelUrl:
    "https://www.instagram.com/reel/DZhOaEmCMnS/?igsh=cHpwOGxhdmx5c3k3",
  reelOrientation: "Landscape",
  letterbox: true,
  showStats: true,
  // Drop files in client/public/ and map them to slots here.
  media: {
    hero: "/o8.mp4",
    // about: "/portrait.jpg",
    // g1: "/wedding.mp4",
  },
  contact: {
    phone: "0547 241 475",
    phoneHref: "tel:0547241475",
    email: "o8mediaproduction@gmail.com",
    socials: [
      { label: "@qwhesi_jnr", href: "#" },
      { label: "@o8_iseverywhere", href: "#" },
    ],
  },
};

/** Shared accent constant for inline styles. */
export const RED = "var(--accent,#EE1C25)";
