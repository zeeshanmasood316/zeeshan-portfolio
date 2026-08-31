import { ImageResponse } from "next/og";
import { identity } from "@/lib/content";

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
          justifyContent: "space-between",
          background: "#4a413c",
          color: "#ebefee",
          padding: "80px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ width: 10, height: 10, borderRadius: 999, background: "#bb6c43" }} />
          <div style={{ fontSize: 24, letterSpacing: 4, textTransform: "uppercase", color: "#ccb499" }}>
            Portfolio
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 88, fontWeight: 700, letterSpacing: -3, lineHeight: 1 }}>
            {identity.name}
          </div>
          <div style={{ fontSize: 32, color: "#d6a68e", marginTop: 24 }}>{identity.focusLine}</div>
        </div>
      </div>
    ),
    { ...size }
  );
}
