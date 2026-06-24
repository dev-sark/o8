import { RED } from "../config";

interface Stat {
  value: React.ReactNode;
  label: string;
}

const STATS: Stat[] = [
  { value: "300+", label: "FILMS DELIVERED" },
  {
    value: (
      <>
        8<span style={{ color: RED }}>+</span>
      </>
    ),
    label: "YEARS",
  },
  { value: "4K", label: "CINEMATIC QUALITY" },
];

/**
 * The hero stat row. `variant="cinematic"` uses the inline baseline layout;
 * `variant="split"` uses the stacked block layout with the longer labels.
 */
export default function HeroStats({
  variant,
}: {
  variant: "cinematic" | "split";
}) {
  if (variant === "split") {
    const labels = ["FILMS DELIVERED", "YEARS BEHIND THE LENS", "CINEMATIC QUALITY"];
    return (
      <div style={{ display: "flex", gap: 36, marginTop: 48, flexWrap: "wrap" }}>
        {STATS.map((s, i) => (
          <div key={i}>
            <div
              style={{
                fontFamily: "'Anton'",
                fontSize: 34,
                color: "#fff",
                lineHeight: 1,
              }}
            >
              {s.value}
            </div>
            <div
              style={{
                fontSize: 12,
                letterSpacing: "1.5px",
                color: "#85858a",
                marginTop: 4,
              }}
            >
              {labels[i]}
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 28, marginTop: 30 }}>
      {STATS.map((s, i) => (
        <div key={i} style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
          <span style={{ fontFamily: "'Anton'", fontSize: 26, color: "#fff" }}>
            {s.value}
          </span>
          <span style={{ fontSize: 11, letterSpacing: "1.5px", color: "#b0b0b3" }}>
            {s.label}
          </span>
        </div>
      ))}
    </div>
  );
}
