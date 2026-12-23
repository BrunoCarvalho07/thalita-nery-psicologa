import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: "999px",
          background: "linear-gradient(135deg, #F9EEF1 0%, #C46D85 100%)",
          color: "#FFFBFC",
          fontSize: 38,
          fontFamily: "Georgia, serif",
          fontWeight: 600,
        }}
      >
        Ψ
      </div>
    ),
    { ...size }
  );
}
