import { useEffect } from "react";
import type { ReelEmbed } from "../lib/reel";

interface Props {
  open: boolean;
  reel: ReelEmbed;
  onClose: () => void;
}

export default function ReelLightbox({ open, reel, onClose }: Props) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 200,
        background: "rgba(5,5,5,.93)",
        backdropFilter: "blur(8px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "clamp(20px,5vw,60px)",
        animation: "o8fade .28s ease both",
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{ position: "relative", width: "100%", maxWidth: reel.maxW }}
      >
        <button
          className="o8-close"
          onClick={onClose}
          aria-label="Close"
          style={{
            position: "absolute",
            top: -44,
            right: 0,
            background: "none",
            border: "none",
            color: "#fff",
            fontSize: 32,
            lineHeight: 1,
            cursor: "pointer",
            padding: 4,
          }}
        >
          ×
        </button>
        <div
          style={{
            position: "relative",
            width: "100%",
            aspectRatio: reel.aspect,
            background: "#000",
            borderRadius: 14,
            overflow: "hidden",
            boxShadow: "0 40px 90px rgba(0,0,0,.7)",
            border: "1px solid rgba(255,255,255,.1)",
          }}
        >
          {reel.hasEmbed && (
            <iframe
              src={reel.embed}
              title="Showreel"
              allow="autoplay; fullscreen; picture-in-picture; encrypted-media"
              allowFullScreen
              style={{
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
                border: 0,
              }}
            />
          )}
          {reel.hasFile && (
            <video
              src={reel.file}
              controls
              autoPlay
              playsInline
              style={{
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
                objectFit: "contain",
                background: "#000",
              }}
            />
          )}
        </div>
      </div>
    </div>
  );
}
