import { useState } from "react";
import { RED } from "../config";
import { categories, gallery, type Category } from "../data/content";
import { MOBILE_QUERY, useMediaQuery } from "../lib/useMediaQuery";
import ImageSlot from "./ImageSlot";
import SectionEyebrow from "./SectionEyebrow";

export default function Portfolio() {
  const [filter, setFilter] = useState<Category>("All");
  const isMobile = useMediaQuery(MOBILE_QUERY);

  return (
    <section
      id="work"
      style={{
        background: "#0E0E0E",
        padding: "clamp(70px,9vw,120px) clamp(20px,5vw,64px)",
        borderTop: "1px solid #181818",
      }}
    >
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "flex-end",
            justifyContent: "space-between",
            gap: 24,
            marginBottom: 40,
          }}
        >
          <div>
            <SectionEyebrow label="SELECTED WORK" />
            <h2
              style={{
                fontFamily: "'Anton'",
                fontSize: "clamp(38px,5.4vw,76px)",
                lineHeight: 0.92,
                textTransform: "uppercase",
                color: "#fff",
              }}
            >
              The <span style={{ color: RED }}>Reel</span>
            </h2>
          </div>

          {/* category filter pills */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
            {categories.map((cat) => {
              const active = filter === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setFilter(cat)}
                  style={{
                    cursor: "pointer",
                    fontFamily: "'Space Grotesk'",
                    fontWeight: 600,
                    fontSize: 13,
                    letterSpacing: ".5px",
                    padding: "10px 18px",
                    borderRadius: 100,
                    border: `1px solid ${active ? RED : "#2a2a2a"}`,
                    background: active ? RED : "transparent",
                    color: active ? "#fff" : "#bdbdbf",
                    transition: "all .2s ease",
                  }}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: isMobile ? "repeat(2,1fr)" : "repeat(4,1fr)",
            gridAutoRows: isMobile ? "150px" : "200px",
            gap: isMobile ? 10 : 14,
          }}
        >
          {gallery.map((shot) => {
            const visible = filter === "All" || filter === shot.cat;
            return (
              <div
                key={shot.id}
                style={{
                  position: "relative",
                  // On mobile use a clean uniform 2-col grid; the magazine
                  // col/row spans only apply on wider screens.
                  gridColumn: isMobile ? "auto" : shot.col,
                  gridRow: isMobile ? "auto" : shot.row,
                  display: visible ? "block" : "none",
                  borderRadius: 16,
                  overflow: "hidden",
                }}
              >
                <ImageSlot
                  slotId={shot.id}
                  src={shot.src}
                  shape="rounded"
                  radius={16}
                  placeholder={`Drop ${shot.tag.toLowerCase()} clip`}
                  style={{ width: "100%", height: "100%" }}
                />
                {/* play badge (decorative) */}
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    pointerEvents: "none",
                    zIndex: 2,
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      width: 54,
                      height: 54,
                      borderRadius: "50%",
                      background: "rgba(238,28,37,.9)",
                      boxShadow: "0 8px 22px rgba(238,28,37,.45)",
                    }}
                  >
                    <div
                      style={{
                        width: 0,
                        height: 0,
                        borderStyle: "solid",
                        borderWidth: "9px 0 9px 15px",
                        borderColor: "transparent transparent transparent #fff",
                        marginLeft: 4,
                      }}
                    />
                  </div>
                </div>
                <div
                  style={{
                    position: "absolute",
                    left: 14,
                    bottom: 12,
                    zIndex: 2,
                    pointerEvents: "none",
                    background: "rgba(11,11,11,.72)",
                    backdropFilter: "blur(4px)",
                    padding: "5px 12px",
                    borderRadius: 100,
                    fontSize: 11,
                    letterSpacing: "1px",
                    fontWeight: 600,
                    color: "#fff",
                  }}
                >
                  {shot.tag}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
