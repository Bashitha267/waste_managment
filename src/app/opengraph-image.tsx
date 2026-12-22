import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Responsible waste management in Sri Lanka";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 90, background: "#163f35", color: "white" }}>
        <div style={{ fontSize: 34, color: "#a9cfaf" }}>{site.name}</div>
        <div style={{ fontSize: 76, marginTop: 24, lineHeight: 1.15 }}>Responsible Waste Management in Sri Lanka</div>
      </div>
    ),
    size,
  );
}
