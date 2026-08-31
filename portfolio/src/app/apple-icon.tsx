import { ImageResponse } from "next/og";
import { identity } from "@/lib/content";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#4a413c",
          color: "#d6a68e",
          fontSize: 96,
          fontWeight: 700,
          fontFamily: "monospace",
        }}
      >
        {identity.name[0]}
      </div>
    ),
    { ...size }
  );
}
