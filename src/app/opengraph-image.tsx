import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/site-config";

export const alt = "Daurix Solutions — Web Design & Software Studio";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

function getDisplayHost(): string {
  try {
    return new URL(siteConfig.baseUrl).host.replace(/^www\./, "");
  } catch {
    return "daurixsolutions.com";
  }
}

export default function OpenGraphImage() {
  const displayHost = getDisplayHost();
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px",
          backgroundColor: "#1E293B",
          backgroundImage:
            "linear-gradient(135deg, #0F172A 0%, #1E293B 55%, #334155 100%)",
          color: "#FFFFFF",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderBottom: "1px solid rgba(255, 255, 255, 0.16)",
            paddingBottom: "24px",
          }}
        >
          <span
            style={{
              fontSize: "28px",
              fontWeight: 700,
              letterSpacing: "-0.02em",
              color: "#FFFFFF",
            }}
          >
            Daurix Solutions
          </span>
          <span
            style={{
              fontSize: "18px",
              color: "#CBD5E1",
            }}
          >
            Web Design & Software Studio
          </span>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "20px",
            maxWidth: "920px",
          }}
        >
          <h1
            style={{
              fontSize: "64px",
              lineHeight: 1.08,
              fontWeight: 800,
              margin: 0,
              letterSpacing: "-0.03em",
              color: "#FFFFFF",
            }}
          >
            Websites and apps built to grow your business.
          </h1>
          <p
            style={{
              fontSize: "26px",
              lineHeight: 1.4,
              margin: 0,
              color: "#CBD5E1",
            }}
          >
            Fast business websites, online stores, and startup MVPs with clear pricing and 100% code ownership.
          </p>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255, 255, 255, 0.16)",
            paddingTop: "24px",
            fontSize: "20px",
            color: "#E2E8F0",
          }}
        >
          <span>From $60 / PKR · Pakistan &amp; Worldwide · 1–6 Weeks</span>
          <span>{displayHost}</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
