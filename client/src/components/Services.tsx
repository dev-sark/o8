import { RED } from "../config";
import { services } from "../data/content";
import SectionEyebrow from "./SectionEyebrow";

export default function Services() {
  return (
    <section
      id="services"
      style={{
        background: "#0B0B0B",
        padding: "clamp(70px,9vw,120px) clamp(20px,5vw,64px)",
      }}
    >
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "flex-end",
            justifyContent: "space-between",
            gap: 20,
            marginBottom: 54,
          }}
        >
          <div>
            <SectionEyebrow label="WHAT WE DO" />
            <h2
              style={{
                fontFamily: "'Anton'",
                fontSize: "clamp(38px,5.4vw,76px)",
                lineHeight: 0.92,
                textTransform: "uppercase",
                color: "#fff",
              }}
            >
              Services Built
              <br />
              To <span style={{ color: RED }}>Tell Stories</span>
            </h2>
          </div>
          <p
            style={{
              maxWidth: 340,
              fontSize: 15,
              lineHeight: 1.7,
              color: "#9a9a9e",
            }}
          >
            Video-first, story-led. From the first frame to the final cut —
            cinematic coverage, delivered with intention.
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill,minmax(280px,1fr))",
            gap: 18,
          }}
        >
          {services.map((svc) => (
            <div
              key={svc.title}
              className="o8-svc"
              style={{
                position: "relative",
                background: "#141414",
                border: "1px solid #1f1f1f",
                borderRadius: 18,
                padding: "30px 28px",
                overflow: "hidden",
                transition: "transform .3s ease,border-color .3s ease",
              }}
            >
              <div
                style={{
                  position: "absolute",
                  top: -30,
                  right: -30,
                  width: 90,
                  height: 90,
                  borderRadius: "50%",
                  background: "rgba(238,28,37,.08)",
                }}
              />
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: 56,
                  height: 56,
                  borderRadius: 14,
                  background: RED,
                  color: "#fff",
                  marginBottom: 22,
                }}
              >
                <svc.Icon />
              </div>
              <h3
                style={{
                  fontFamily: "'Anton'",
                  fontSize: 24,
                  letterSpacing: ".5px",
                  textTransform: "uppercase",
                  color: "#fff",
                  marginBottom: 10,
                }}
              >
                {svc.title}
              </h3>
              <p style={{ fontSize: 14, lineHeight: 1.65, color: "#9a9a9e" }}>
                {svc.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
