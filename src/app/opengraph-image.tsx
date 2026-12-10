import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "#0b233a",
          color: "#fff",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <div style={{ fontSize: 32, fontWeight: 800 }}>Wash Studio</div>
        <div style={{ fontSize: 72, fontWeight: 700, lineHeight: 1.05, marginTop: 24, maxWidth: 900 }}>
          Laundromats that pay for themselves.
        </div>
        <div style={{ fontSize: 28, opacity: 0.7, marginTop: 24 }}>
          Feasibility, engineering, and launch — 100% your profit.
        </div>
      </div>
    ),
    { ...size }
  );
}
