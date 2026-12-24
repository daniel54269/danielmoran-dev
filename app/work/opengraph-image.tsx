import { ImageResponse } from "next/og";

export const alt = "Daniel Moran: 27 automations that replace about 60 hours of manual work a week";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Shown when the Work link is sent in a message, where it is about 300 px wide: few words, big type.
export default function OG() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#0a0a0a",
          backgroundImage:
            "radial-gradient(80% 60% at 80% 100%, rgba(232,228,220,0.08), transparent 60%)",
          display: "flex",
          flexDirection: "column",
          padding: "60px 72px",
          color: "#f4f4f5",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ fontSize: 46, fontWeight: 600 }}>Daniel Moran</div>
        <div style={{ fontSize: 152, fontWeight: 600, letterSpacing: -5, lineHeight: 1, marginTop: 66, color: "#e8e4dc" }}>
          27 automations
        </div>
        <div style={{ fontSize: 58, lineHeight: 1.2, marginTop: 26, color: "#d4d4d8", maxWidth: 1040 }}>
          that replace about 60 hours of manual work a week
        </div>
        <div style={{ display: "flex", marginTop: "auto", fontSize: 38, color: "#a1a1aa" }}>
          HubSpot, Salesforce, Claude, SQL, Python
        </div>
      </div>
    ),
    { ...size }
  );
}
