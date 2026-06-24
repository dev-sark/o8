import { RED, siteConfig } from "../config";
import ImageSlot from "./ImageSlot";
import HeroStats from "./HeroStats";

const bracketBase: React.CSSProperties = {
  position: "absolute",
  width: 34,
  height: 34,
  zIndex: 7,
};
const sprocket: React.CSSProperties = {
  position: "absolute",
  top: 0,
  bottom: 0,
  width: 22,
  zIndex: 6,
  background: "#000",
  backgroundImage:
    "repeating-linear-gradient(to bottom,#000 0 9px,rgba(255,255,255,.82) 9px 20px,#000 20px 30px)",
};

export default function HeroCinematic({
  onPlayReel,
}: {
  onPlayReel: (e: React.MouseEvent) => void;
}) {
  return (
    <>
      {/* full-bleed media */}
      <div style={{ position: "absolute", inset: 0, zIndex: 0 }}>
        <ImageSlot
          slotId="hero"
          shape="rect"
          placeholder="Drop a showreel still or video frame"
          style={{ width: "100%", height: "100%" }}
        />
      </div>

      {/* legibility overlays */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 1,
          background:
            "linear-gradient(180deg,rgba(11,11,11,.62) 0%,rgba(11,11,11,.18) 40%,rgba(11,11,11,.55) 70%,rgba(11,11,11,.92) 100%)",
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 1,
          background:
            "radial-gradient(120% 95% at 50% 42%,transparent 42%,rgba(0,0,0,.6) 100%)",
        }}
      />
      {/* film grain */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 1,
          backgroundImage:
            "radial-gradient(rgba(255,255,255,.05) .5px,transparent .6px)",
          backgroundSize: "4px 4px",
          mixBlendMode: "overlay",
          opacity: 0.5,
        }}
      />

      {/* letterbox bars */}
      {siteConfig.letterbox && (
        <>
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              height: "6.5vh",
              minHeight: 42,
              background: "#000",
              zIndex: 5,
              borderBottom: "1px solid rgba(255,255,255,.07)",
            }}
          />
          <div
            style={{
              position: "absolute",
              bottom: 0,
              left: 0,
              right: 0,
              height: "6.5vh",
              minHeight: 42,
              background: "#000",
              zIndex: 5,
              borderTop: "1px solid rgba(255,255,255,.07)",
            }}
          />
        </>
      )}

      {/* sprocket strips */}
      <div style={{ ...sprocket, left: 0 }} />
      <div style={{ ...sprocket, right: 0 }} />

      {/* viewfinder corner brackets */}
      <div
        style={{
          ...bracketBase,
          top: "clamp(54px,9vh,92px)",
          left: "clamp(46px,6vw,86px)",
          borderTop: "2px solid rgba(255,255,255,.7)",
          borderLeft: "2px solid rgba(255,255,255,.7)",
        }}
      />
      <div
        style={{
          ...bracketBase,
          top: "clamp(54px,9vh,92px)",
          right: "clamp(46px,6vw,86px)",
          borderTop: "2px solid rgba(255,255,255,.7)",
          borderRight: "2px solid rgba(255,255,255,.7)",
        }}
      />
      <div
        style={{
          ...bracketBase,
          bottom: "clamp(54px,9vh,92px)",
          left: "clamp(46px,6vw,86px)",
          borderBottom: "2px solid rgba(255,255,255,.7)",
          borderLeft: "2px solid rgba(255,255,255,.7)",
        }}
      />
      <div
        style={{
          ...bracketBase,
          bottom: "clamp(54px,9vh,92px)",
          right: "clamp(46px,6vw,86px)",
          borderBottom: "2px solid rgba(255,255,255,.7)",
          borderRight: "2px solid rgba(255,255,255,.7)",
        }}
      />

      {/* top HUD */}
      <div
        style={{
          position: "absolute",
          top: "clamp(54px,9vh,92px)",
          left: 0,
          right: 0,
          zIndex: 8,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "0 clamp(24px,11vw,150px)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span
            style={{
              display: "block",
              width: 10,
              height: 10,
              borderRadius: "50%",
              background: RED,
              boxShadow: `0 0 12px ${RED}`,
              animation: "o8blink 1.6s steps(1) infinite",
            }}
          />
          <span style={{ fontSize: 12, letterSpacing: "2.5px", fontWeight: 600, color: "#fff" }}>
            REC
          </span>
          <span
            style={{
              fontSize: 12,
              letterSpacing: "2.5px",
              fontWeight: 600,
              color: "rgba(255,255,255,.55)",
            }}
          >
            4K · 24FPS
          </span>
        </div>
        <div
          style={{
            fontFamily: "'Anton'",
            fontSize: 14,
            letterSpacing: "2px",
            color: "rgba(255,255,255,.8)",
          }}
        >
          00:48:12
        </div>
      </div>

      {/* play button */}
      <div
        style={{
          position: "absolute",
          top: "30%",
          left: "73%",
          transform: "translate(-50%,-50%)",
          zIndex: 7,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          pointerEvents: "none",
        }}
      >
        <div
          style={{
            position: "relative",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 96,
            height: 96,
          }}
        >
          <span
            style={{
              position: "absolute",
              inset: 0,
              borderRadius: "50%",
              border: "2px solid rgba(255,255,255,.55)",
              animation: "o8pulse 2.4s ease-out infinite",
            }}
          />
          <span
            style={{
              position: "absolute",
              inset: 0,
              borderRadius: "50%",
              border: "2px solid rgba(255,255,255,.4)",
              animation: "o8pulse 2.4s ease-out 1.2s infinite",
            }}
          />
          <a
            className="o8-playlink"
            href="#work"
            onClick={onPlayReel}
            style={{
              pointerEvents: "auto",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 88,
              height: 88,
              borderRadius: "50%",
              background: RED,
              boxShadow: "0 18px 44px rgba(238,28,37,.55)",
              animation: "o8play 3s ease-in-out infinite",
            }}
          >
            <span
              style={{
                width: 0,
                height: 0,
                borderStyle: "solid",
                borderWidth: "15px 0 15px 26px",
                borderColor: "transparent transparent transparent #fff",
                marginLeft: 6,
                display: "block",
              }}
            />
          </a>
        </div>
      </div>

      {/* bottom content */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 0,
          zIndex: 8,
          padding: "0 clamp(24px,11vw,150px) calc(6.5vh + clamp(26px,4vh,48px))",
        }}
      >
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 11,
              marginBottom: 18,
            }}
          >
            <span style={{ display: "block", width: 30, height: 2, background: RED }} />
            <span
              style={{
                fontSize: 12,
                letterSpacing: "3.5px",
                fontWeight: 600,
                color: "#e6e6e8",
              }}
            >
              CINEMATIC VIDEOGRAPHY · GHANA
            </span>
          </div>
          <h1
            style={{
              fontFamily: "'Anton'",
              fontSize: "clamp(50px,8.6vw,138px)",
              lineHeight: 0.86,
              letterSpacing: "-1px",
              textTransform: "uppercase",
              color: "#fff",
              textShadow: "0 6px 40px rgba(0,0,0,.5)",
            }}
          >
            Lights. Camera.
            <br />
            <span style={{ color: RED }}>You.</span>
          </h1>
          <p
            style={{
              marginTop: 30,
              maxWidth: 540,
              fontSize: "clamp(15px,1.5vw,19px)",
              lineHeight: 1.6,
              color: "#d4d4d6",
            }}
          >
            Cinematic films for the moments that matter — weddings, events, brands
            &amp; music. Plus photography when a still says it best.
          </p>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              gap: 14,
              marginTop: 30,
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
                padding: "16px 32px",
                borderRadius: 100,
                boxShadow: "0 12px 30px rgba(238,28,37,.45)",
              }}
            >
              Book a Shoot →
            </a>
            <a
              className="o8-btn-glass"
              href="#work"
              onClick={onPlayReel}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 10,
                background: "rgba(255,255,255,.08)",
                color: "#fff",
                textDecoration: "none",
                fontWeight: 600,
                fontSize: 16,
                padding: "16px 32px",
                borderRadius: 100,
                border: "1.5px solid rgba(255,255,255,.35)",
                backdropFilter: "blur(6px)",
              }}
            >
              ▶ Watch the Reel
            </a>
          </div>

          {/* editor timeline */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 14,
              marginTop: 34,
              maxWidth: 620,
            }}
          >
            <span
              style={{
                fontFamily: "'Anton'",
                fontSize: 13,
                letterSpacing: "1px",
                color: "rgba(255,255,255,.85)",
              }}
            >
              00:48
            </span>
            <div
              style={{
                flex: 1,
                position: "relative",
                height: 4,
                borderRadius: 4,
                background: "rgba(255,255,255,.22)",
              }}
            >
              <div
                style={{
                  position: "absolute",
                  left: 0,
                  top: 0,
                  bottom: 0,
                  width: "34%",
                  background: RED,
                  borderRadius: 4,
                }}
              />
              <div
                style={{
                  position: "absolute",
                  left: "34%",
                  top: "50%",
                  transform: "translate(-50%,-50%)",
                  width: 13,
                  height: 13,
                  borderRadius: "50%",
                  background: "#fff",
                  boxShadow: "0 2px 8px rgba(0,0,0,.5)",
                }}
              />
            </div>
            <span
              style={{
                fontFamily: "'Anton'",
                fontSize: 13,
                letterSpacing: "1px",
                color: "rgba(255,255,255,.55)",
              }}
            >
              02:30
            </span>
          </div>

          {siteConfig.showStats && <HeroStats variant="cinematic" />}
        </div>
      </div>
    </>
  );
}
