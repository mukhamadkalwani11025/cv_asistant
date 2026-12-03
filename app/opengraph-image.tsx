import { ImageResponse } from "next/og";

export const alt = "Asisten CV: analisis CV dan surat lamaran dengan AI";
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
          alignItems: "center",
          justifyContent: "space-between",
          padding: "64px 80px",
          background:
            "linear-gradient(135deg, #312e81 0%, #4f46e5 60%, #6366f1 100%)",
          color: "#ffffff",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            maxWidth: 700,
          }}
        >
          <div style={{ display: "flex", alignItems: "center" }}>
            <svg width="72" height="72" viewBox="0 0 64 64">
              <rect width="64" height="64" rx="16" fill="#ffffff" />
              <path
                d="M20 12h18l10 10v28a4 4 0 0 1-4 4H20a4 4 0 0 1-4-4V16a4 4 0 0 1 4-4z"
                fill="#4f46e5"
              />
              <path d="M38 12l10 10H38z" fill="#a5b4fc" />
              <path
                d="M24 38l6 6 11-12"
                fill="none"
                stroke="#ffffff"
                strokeWidth="4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <div
              style={{
                display: "flex",
                marginLeft: 20,
                fontSize: 40,
                fontWeight: 700,
              }}
            >
              Asisten CV
            </div>
          </div>

          <div
            style={{
              display: "flex",
              marginTop: 40,
              fontSize: 60,
              fontWeight: 700,
              lineHeight: 1.1,
            }}
          >
            CV-mu cocok dengan lowongan yang kamu incar?
          </div>

          <div
            style={{
              display: "flex",
              marginTop: 28,
              fontSize: 30,
              color: "#c7d2fe",
            }}
          >
            Skor kecocokan, saran perbaikan, dan surat lamaran dengan bantuan AI.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            width: 280,
            height: 280,
            borderRadius: 9999,
            background: "rgba(255,255,255,0.12)",
            border: "10px solid #a5b4fc",
          }}
        >
          <div style={{ display: "flex", fontSize: 110, fontWeight: 700 }}>
            82
          </div>
          <div style={{ display: "flex", fontSize: 26, color: "#c7d2fe" }}>
            skor cocok
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}