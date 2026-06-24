import type { ReelOrientation } from "../config";

export interface ReelEmbed {
  /** iframe src for hosted players (YouTube/Vimeo/Drive/Instagram/other). */
  embed: string;
  /** direct video file src (mp4/webm/mov), used with a <video> tag. */
  file: string;
  hasEmbed: boolean;
  hasFile: boolean;
  /** CSS aspect-ratio for the lightbox frame. */
  aspect: string;
  /** max width for the lightbox container. */
  maxW: string;
}

/**
 * Turn an arbitrary reel URL into an embeddable source.
 * Ported from the original design's renderVals() logic.
 */
export function resolveReel(
  reelUrl: string,
  orientation: ReelOrientation
): ReelEmbed {
  const url = (reelUrl || "").trim();
  let embed = "";
  let file = "";

  if (url) {
    const yt = url.match(
      /(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/|live\/))([\w-]{6,})/
    );
    const vm = url.match(/vimeo\.com\/(?:video\/)?(\d+)/);
    const gd = url.match(
      /drive\.google\.com\/(?:file\/d\/|open\?id=|uc\?id=)([\w-]{10,})/
    );
    const ig = url.match(/instagram\.com\/(?:reel|reels|p|tv)\/([\w-]+)/);

    if (yt) embed = `https://www.youtube.com/embed/${yt[1]}?autoplay=1&rel=0`;
    else if (vm) embed = `https://player.vimeo.com/video/${vm[1]}?autoplay=1`;
    else if (gd) embed = `https://drive.google.com/file/d/${gd[1]}/preview`;
    else if (ig) embed = `https://www.instagram.com/reel/${ig[1]}/embed`;
    else if (/\.(mp4|webm|mov)(\?|#|$)/i.test(url)) file = url;
    else embed = url;
  }

  const portrait = orientation === "Portrait";
  return {
    embed,
    file,
    hasEmbed: !!embed,
    hasFile: !!file,
    aspect: portrait ? "9 / 16" : "16 / 9",
    maxW: portrait ? "420px" : "1000px",
  };
}
