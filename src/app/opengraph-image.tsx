import { ImageResponse } from "next/og";

export const runtime = "nodejs";
export const alt = "Codeverse - Learn, Build, Grow";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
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
          background: "linear-gradient(135deg, #071a18, #0b1020 65%, #102b43)",
          color: "white",
        }}
      >
        <div style={{ color: "#34d399", fontSize: 28, fontWeight: 700 }}>
          DEVELOPER LEARNING PLATFORM
        </div>
        <div style={{ fontSize: 92, fontWeight: 900, marginTop: 35 }}>
          CODEVERSE
        </div>
        <div style={{ fontSize: 38, color: "#a7f3d0", marginTop: 20 }}>
          Learn. Build. Grow.
        </div>
        <div style={{ fontSize: 24, color: "#cbd5e1", marginTop: 45 }}>
          Learn programming • Practice coding • Build real projects
        </div>
      </div>
    ),
    { ...size }
  );
}
