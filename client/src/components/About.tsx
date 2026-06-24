import { RED } from "../config";
import ImageSlot from "./ImageSlot";
import SectionEyebrow from "./SectionEyebrow";

const tags = [
  "🎬 Cinematic Video",
  "🎨 Pro Color Grade",
  "📸 Photography Too",
  "⚡ Fast Turnaround",
];

export default function About() {
  return (
    <section
      id="about"
      style={{
        background: "#0B0B0B",
        padding: "clamp(70px,9vw,120px) clamp(20px,5vw,64px)",
      }}
    >
      <div
        style={{
          maxWidth: 1180,
          margin: "0 auto",
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          gap: "clamp(36px,5vw,72px)",
        }}
      >
        <div style={{ flex: "0 1 380px", minWidth: 280, position: "relative" }}>
          <div
            style={{
              position: "absolute",
              top: -18,
              left: -18,
              right: 18,
              bottom: 18,
              border: `2px solid ${RED}`,
              borderRadius: 20,
              zIndex: 0,
            }}
          />
          <ImageSlot
            slotId="about"
            shape="rounded"
            radius={20}
            placeholder="Drop a behind-the-lens portrait"
            style={{
              position: "relative",
              zIndex: 1,
              width: "100%",
              aspectRatio: "3/4",
            }}
          />
        </div>

        <div style={{ flex: "1 1 420px", minWidth: 300 }}>
          <SectionEyebrow label="THE STORYTELLER" />
          <h2
            style={{
              fontFamily: "'Anton'",
              fontSize: "clamp(34px,4.8vw,64px)",
              lineHeight: 0.95,
              textTransform: "uppercase",
              color: "#fff",
              marginBottom: 22,
            }}
          >
            Behind <span style={{ color: RED }}>The Lens</span>
          </h2>
          <p
            style={{
              fontSize: 16,
              lineHeight: 1.8,
              color: "#b6b6b9",
              marginBottom: 18,
            }}
          >
            O8 Media is the work of a Ghana-based videographer obsessed with
            motion, light and the stories that live between frames. Film is the
            craft — every project is directed, shot and color-graded to make the
            moment feel as big as it really was.
          </p>
          <p
            style={{
              fontSize: 16,
              lineHeight: 1.8,
              color: "#9a9a9e",
              marginBottom: 30,
            }}
          >
            Weddings, events, brand campaigns, music videos — and photography
            too, whenever a still says it best. Whatever the occasion, the
            mission is the same: create magic and memories that outlast the
            moment.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
            {tags.map((t) => (
              <span
                key={t}
                style={{
                  fontSize: 13,
                  fontWeight: 600,
                  color: "#fff",
                  background: "#161616",
                  border: "1px solid #242424",
                  padding: "9px 16px",
                  borderRadius: 100,
                }}
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
