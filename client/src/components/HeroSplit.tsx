import { RED, siteConfig } from "../config";
import ImageSlot from "./ImageSlot";
import HeroStats from "./HeroStats";

export default function HeroSplit({
  onPlayReel,
  isMobile = false,
}: {
  onPlayReel: (e: React.MouseEvent) => void;
  isMobile?: boolean;
}) {
  return (
    <div
      style={{
        // Absolute/centered on desktop; normal flow on mobile so the header
        // can grow with the stacked content instead of clipping it.
        position: isMobile ? "relative" : "absolute",
        inset: isMobile ? undefined : 0,
        width: isMobile ? "100%" : undefined,
        display: "flex",
        alignItems: "center",
        overflow: "hidden",
        padding: isMobile
          ? "104px clamp(20px,5vw,64px) 56px"
          : "120px clamp(20px,5vw,64px) 60px",
      }}
    >
      {/* dotted accent block */}
      <div
        style={{
          position: "absolute",
          top: 90,
          left: "clamp(20px,5vw,64px)",
          width: 140,
          height: 90,
          backgroundImage: `radial-gradient(${RED} 1.7px,transparent 1.8px)`,
          backgroundSize: "13px 13px",
          opacity: 0.85,
          zIndex: 2,
        }}
      />
      {/* giant ghost word + red diagonal panel — desktop only (they sit under
          the stacked mobile content and hurt legibility) */}
      {!isMobile && (
        <>
          <div
            style={{
              position: "absolute",
              right: "-2vw",
              top: "6%",
              fontFamily: "'Anton'",
              fontSize: "26vw",
              lineHeight: 0.8,
              color: "#121212",
              letterSpacing: "-1vw",
              zIndex: 0,
              userSelect: "none",
              pointerEvents: "none",
            }}
          >
            FILM
          </div>
          <div
            style={{
              position: "absolute",
              right: 0,
              top: 0,
              bottom: 0,
              width: "46%",
              background: `linear-gradient(150deg,${RED},#C70812)`,
              clipPath: "polygon(28% 0,100% 0,100% 100%,0 100%)",
              zIndex: 1,
              opacity: 0.96,
            }}
          />
          <div
            style={{
              position: "absolute",
              right: 0,
              top: 0,
              bottom: 0,
              width: "46%",
              backgroundImage:
                "radial-gradient(rgba(255,255,255,.18) 1.4px,transparent 1.5px)",
              backgroundSize: "15px 15px",
              clipPath: "polygon(28% 0,100% 0,100% 100%,0 100%)",
              zIndex: 1,
            }}
          />
        </>
      )}

      <div
        style={{
          position: "relative",
          zIndex: 3,
          maxWidth: 1280,
          margin: "0 auto",
          width: "100%",
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          gap: 48,
        }}
      >
        {/* left: copy */}
        <div style={{ flex: "1 1 480px", minWidth: isMobile ? 0 : 320 }}>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              marginBottom: 26,
            }}
          >
            <span
              style={{
                display: "flex",
                color: RED,
                fontWeight: 800,
                letterSpacing: "-2px",
                fontSize: 18,
              }}
            >
              »»
            </span>
            <span
              style={{
                fontSize: 13,
                letterSpacing: "3px",
                fontWeight: 600,
                color: "#bdbdbf",
              }}
            >
              DIGITAL SERVICES &amp; VIDEOGRAPHY
            </span>
          </div>
          <h1
            style={{
              fontFamily: "'Anton'",
              fontSize: "clamp(56px,8.4vw,128px)",
              lineHeight: 0.86,
              letterSpacing: "-1px",
              textTransform: "uppercase",
              color: "#fff",
            }}
          >
            Stories
            <br />
            <span style={{ color: RED }}>Told In</span>
            <br />
            <span style={{ WebkitTextStroke: "2px #fff", color: "transparent" }}>
              Motion
            </span>
          </h1>
          <p
            style={{
              marginTop: 28,
              maxWidth: 480,
              fontSize: "clamp(15px,1.4vw,18px)",
              lineHeight: 1.7,
              color: "#b6b6b9",
            }}
          >
            Cinematic videography for weddings, events, brands and music — plus
            photography when the moment calls for a still. We don't just record
            what happens, we direct how it{" "}
            <em style={{ fontStyle: "normal", color: "#fff" }}>feels</em>. Based
            in Ghana, shooting everywhere.
          </p>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: 14,
              marginTop: 36,
            }}
          >
            <a
              className="o8-btn-accent"
              href="#book"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 10,
                background: RED,
                color: "#fff",
                textDecoration: "none",
                fontWeight: 600,
                fontSize: 16,
                padding: "16px 30px",
                borderRadius: 100,
                boxShadow: "0 12px 30px rgba(238,28,37,.4)",
              }}
            >
              Book a Shoot →
            </a>
            <a
              className="o8-btn-ghost"
              href="#work"
              onClick={onPlayReel}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 10,
                background: "transparent",
                color: "#fff",
                textDecoration: "none",
                fontWeight: 600,
                fontSize: 16,
                padding: "16px 30px",
                borderRadius: 100,
                border: "1.5px solid #3a3a3a",
              }}
            >
              ▶ Watch the Reel
            </a>
          </div>

          {siteConfig.showStats && <HeroStats variant="split" />}
        </div>

        {/* right: framed reel card */}
        <div
          style={{
            flex: "0 1 460px",
            minWidth: isMobile ? 0 : 300,
            width: isMobile ? "100%" : undefined,
            position: "relative",
            display: "flex",
            justifyContent: "center",
          }}
        >
          <div style={{ position: "relative", width: "100%", maxWidth: 460 }}>
            <div
              style={{
                position: "relative",
                border: "4px solid rgba(255,255,255,.9)",
                borderRadius: 16,
                overflow: "hidden",
                boxShadow: "0 30px 70px rgba(0,0,0,.55)",
              }}
            >
              <ImageSlot
                slotId="hero"
                shape="rounded"
                radius={12}
                placeholder="Drop a showreel still / video frame"
                style={{ width: "100%", aspectRatio: "16/9" }}
              />
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  pointerEvents: "none",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    width: 86,
                    height: 86,
                    borderRadius: "50%",
                    background: "rgba(238,28,37,.92)",
                    boxShadow: "0 14px 34px rgba(238,28,37,.5)",
                    animation: "o8bob 4s ease-in-out infinite",
                  }}
                >
                  <div
                    style={{
                      width: 0,
                      height: 0,
                      borderStyle: "solid",
                      borderWidth: "14px 0 14px 24px",
                      borderColor: "transparent transparent transparent #fff",
                      marginLeft: 6,
                    }}
                  />
                </div>
              </div>
              <div
                style={{
                  position: "absolute",
                  left: 14,
                  bottom: 12,
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  background: "rgba(11,11,11,.7)",
                  backdropFilter: "blur(4px)",
                  padding: "5px 11px",
                  borderRadius: 100,
                }}
              >
                <span
                  style={{
                    width: 8,
                    height: 8,
                    borderRadius: "50%",
                    background: RED,
                    display: "block",
                  }}
                />
                <span
                  style={{
                    fontSize: 11,
                    letterSpacing: "1.5px",
                    fontWeight: 600,
                    color: "#fff",
                  }}
                >
                  REC · 4K · 24FPS
                </span>
              </div>
              <div
                style={{
                  position: "absolute",
                  right: 14,
                  bottom: 12,
                  fontFamily: "'Anton'",
                  fontSize: 13,
                  letterSpacing: "1px",
                  color: "rgba(255,255,255,.85)",
                }}
              >
                00:48
              </div>
            </div>

            {/* floating spinner badge */}
            <div
              style={{
                position: "absolute",
                top: -26,
                left: -26,
                width: 74,
                height: 74,
                borderRadius: "50%",
                border: "5px solid #0B0B0B",
                background: "#fff",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                animation: "o8bob 5s ease-in-out infinite",
                boxShadow: "0 12px 28px rgba(0,0,0,.4)",
              }}
            >
              <div
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: "50%",
                  border: `3px solid ${RED}`,
                  animation: "o8spin 9s linear infinite",
                  borderTopColor: "transparent",
                  borderRightColor: "transparent",
                }}
              />
            </div>

            {/* floating caption card */}
            <div
              style={{
                position: "absolute",
                bottom: -18,
                right: -18,
                background: "#fff",
                color: "#0B0B0B",
                padding: "12px 16px",
                borderRadius: 14,
                boxShadow: "0 16px 36px rgba(0,0,0,.35)",
                animation: "o8bob 6s ease-in-out infinite",
              }}
            >
              <div
                style={{
                  fontFamily: "'Anton'",
                  fontSize: 15,
                  letterSpacing: ".5px",
                  textTransform: "uppercase",
                }}
              >
                The Showreel
              </div>
              <div
                style={{
                  fontSize: 12,
                  fontWeight: 600,
                  marginTop: 2,
                  color: RED,
                }}
              >
                Watch the latest cut
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
