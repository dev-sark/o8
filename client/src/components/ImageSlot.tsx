import type { CSSProperties } from "react";
import { useSlot } from "../lib/media";
import { siteConfig, type SlotId } from "../config";

const isVideoPath = (p: string) => /\.(mp4|webm|mov)(\?|#|$)/i.test(p);

interface ImageSlotProps {
  /** Fillable slot id (hero, about, g1..g8). Owner media for it wins. */
  slotId?: SlotId;
  /** Fallback image src when no owner media is assigned. */
  src?: string;
  alt?: string;
  placeholder?: string;
  shape?: "rect" | "rounded";
  /** corner radius in px when shape="rounded". */
  radius?: number;
  style?: CSSProperties;
}

const coverStyle: CSSProperties = {
  display: "block",
  width: "100%",
  height: "100%",
  objectFit: "cover",
};

/**
 * A fillable media slot — the React equivalent of the design's <image-slot>.
 * Resolution order: owner-uploaded media (image or video) → `src` fallback →
 * the framed placeholder.
 */
export default function ImageSlot({
  slotId,
  src,
  alt = "",
  placeholder = "Add media",
  shape = "rect",
  radius = 0,
  style,
}: ImageSlotProps) {
  const owner = useSlot(slotId);
  const borderRadius = shape === "rounded" ? radius : 0;

  // Resolution order: owner upload → committed file in config.media → `src`
  // prop → placeholder. Local paths are treated as video when they look like
  // one (.mp4/.webm/.mov).
  const localPath = (slotId ? siteConfig.media[slotId] : undefined) ?? src;
  const local = localPath
    ? ({ type: isVideoPath(localPath) ? "video" : "image", url: localPath } as const)
    : null;
  const media = owner ?? local;

  return (
    <div
      style={{
        position: "relative",
        display: "block",
        overflow: "hidden",
        borderRadius,
        background: "linear-gradient(135deg,#161616 0%,#101010 100%)",
        ...style,
      }}
    >
      {media ? (
        media.type === "video" ? (
          <video
            src={media.url}
            autoPlay
            muted
            loop
            playsInline
            style={coverStyle}
          />
        ) : (
          <img src={media.url} alt={alt} style={coverStyle} />
        )
      ) : (
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
            padding: 20,
            backgroundImage:
              "radial-gradient(rgba(255,255,255,.04) .5px,transparent .6px)",
            backgroundSize: "5px 5px",
          }}
        >
          <span
            style={{
              fontSize: 12,
              letterSpacing: "1.5px",
              fontWeight: 600,
              color: "#5a5a5e",
              textTransform: "uppercase",
            }}
          >
            {placeholder}
          </span>
        </div>
      )}
    </div>
  );
}
