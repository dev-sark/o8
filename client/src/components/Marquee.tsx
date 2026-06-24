import { RED } from "../config";

const TEXT =
  "WEDDING FILMS · BRAND CONTENT · MUSIC VIDEOS · EVENT COVERAGE · CINEMATIC REELS · WEDDING FILMS · BRAND CONTENT · MUSIC VIDEOS · EVENT COVERAGE · CINEMATIC REELS · ";

const span: React.CSSProperties = {
  fontFamily: "'Anton'",
  fontSize: 22,
  letterSpacing: "1px",
  color: "#fff",
  textTransform: "uppercase",
  paddingRight: 38,
};

export default function Marquee() {
  return (
    <div
      style={{
        background: RED,
        overflow: "hidden",
        whiteSpace: "nowrap",
        padding: "14px 0",
        borderTop: "1px solid rgba(0,0,0,.15)",
        borderBottom: "1px solid rgba(0,0,0,.15)",
      }}
    >
      <div
        style={{
          display: "inline-flex",
          animation: "o8marquee 30s linear infinite",
        }}
      >
        <span style={span}>{TEXT}</span>
        <span style={span}>{TEXT}</span>
      </div>
    </div>
  );
}
