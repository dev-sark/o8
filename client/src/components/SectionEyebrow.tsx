import { RED } from "../config";

/** The repeated "»» LABEL" eyebrow used above each section heading. */
export default function SectionEyebrow({
  label,
  size = 16,
}: {
  label: string;
  size?: number;
}) {
  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 10,
        marginBottom: 14,
      }}
    >
      <span
        style={{
          color: RED,
          fontWeight: 800,
          letterSpacing: "-2px",
          fontSize: size,
        }}
      >
        »»
      </span>
      <span
        style={{
          fontSize: 12,
          letterSpacing: "3px",
          fontWeight: 600,
          color: "#85858a",
        }}
      >
        {label}
      </span>
    </div>
  );
}
