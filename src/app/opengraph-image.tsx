import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";
import {
  MATRA_MARK_PATH,
  MATRA_MARK_VIEWBOX,
} from "@/components/brand/matraMark";

export const alt = `${siteConfig.name}: ${siteConfig.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 80,
        background: "#FFFFFF",
        color: "#0A0A0A",
        border: "1px solid #EAEAEA",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
        <svg
          width={104}
          height={65}
          viewBox={`0 0 ${MATRA_MARK_VIEWBOX.width} ${MATRA_MARK_VIEWBOX.height}`}
        >
          <path d={MATRA_MARK_PATH} fill="#0A0A0A" />
        </svg>
        <div style={{ fontSize: 52, fontWeight: 700, letterSpacing: -1.5 }}>
          {siteConfig.name}
        </div>
      </div>

      <div
        style={{
          display: "flex",
          fontSize: 64,
          fontWeight: 700,
          lineHeight: 1.1,
          letterSpacing: -2,
          maxWidth: 1000,
        }}
      >
        Ekosistem software untuk mendukung pertumbuhan bisnis dan lembaga di
        Indonesia.
      </div>

      <div style={{ display: "flex", fontSize: 28, color: "#525252" }}>
        Matra LMS · Matra ERP · Matra CRM · Sistem custom
      </div>
    </div>,
    size,
  );
}
