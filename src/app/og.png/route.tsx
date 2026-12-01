import { ImageResponse } from "next/og";
import { site } from "@/content/site";
import { profile } from "@/content/profile";

export const dynamic = "force-static";

export function GET() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 80, background: "#1f2b33", color: "#e8edf0" }}>
        <div style={{ fontSize: 28, letterSpacing: 4, color: "#f2a541", textTransform: "uppercase" }}>{profile.eyebrow}</div>
        <div style={{ fontSize: 96, fontWeight: 700, marginTop: 16 }}>{site.name}</div>
        <div style={{ fontSize: 40, color: "#9fb0ba", marginTop: 12 }}>{profile.headline}</div>
        <div style={{ display: "flex", fontSize: 30, color: "#e8edf0", marginTop: 48 }}>jonofish<span style={{ color: "#f2a541" }}>.</span>com</div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
