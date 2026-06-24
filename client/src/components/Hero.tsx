import { RED, siteConfig } from "../config";
import { MOBILE_QUERY, useMediaQuery } from "../lib/useMediaQuery";
import HeroCinematic from "./HeroCinematic";
import HeroSplit from "./HeroSplit";

export default function Hero({
  onPlayReel,
}: {
  onPlayReel: (e: React.MouseEvent) => void;
}) {
  const isMobile = useMediaQuery(MOBILE_QUERY);
  // The Split layout stacks on mobile and can exceed the viewport, so let the
  // header grow instead of clipping it. Cinematic stays full-bleed 100vh.
  const autoHeight = isMobile && siteConfig.heroLayout === "Split";

  return (
    <header
      id="home"
      style={{
        position: "relative",
        height: autoHeight ? "auto" : "100vh",
        minHeight: autoHeight ? "100vh" : 620,
        background: "#0B0B0B",
        overflow: "hidden",
      }}
    >
      {siteConfig.heroLayout === "Cinematic" ? (
        <HeroCinematic onPlayReel={onPlayReel} />
      ) : (
        <HeroSplit onPlayReel={onPlayReel} isMobile={isMobile} />
      )}

      {/* scroll cue — hidden on the auto-height mobile hero (no fixed bottom) */}
      {!autoHeight && (
        <div
          style={{
            position: "absolute",
            bottom: 14,
            left: "50%",
            transform: "translateX(-50%)",
            zIndex: 9,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 7,
          }}
        >
          <span style={{ fontSize: 10, letterSpacing: "3px", color: "#9a9a9e" }}>
            SCROLL
          </span>
          <div
            style={{
              width: 1,
              height: 30,
              background: `linear-gradient(${RED},transparent)`,
            }}
          />
        </div>
      )}
    </header>
  );
}
