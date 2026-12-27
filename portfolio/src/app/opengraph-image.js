import { ImageResponse } from "next/og";

export const alt = "Grant Wasserman, software engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 80, background: "#ffffff", color: "#171717" }}>
        <div style={{ fontSize: 88, fontWeight: 700 }}>Grant Wasserman</div>
        <div style={{ fontSize: 40, marginTop: 24, opacity: 0.75 }}>Software engineer: projects, experience and blog</div>
      </div>
    ),
    size,
  );
}
