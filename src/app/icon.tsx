import { ImageResponse } from "next/og";

export const size = {
  width: 32,
  height: 32,
};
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
          backgroundColor: "#0A1128",
          borderRadius: "8px",
          position: "relative",
        }}
      >
        <svg
          width="22"
          height="22"
          viewBox="0 0 100 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M10 15L45 50L10 85V15Z"
            fill="url(#grad1)"
          />
          <path
            d="M38 15L73 50L38 85V15Z"
            fill="url(#grad2)"
          />
          <defs>
            <linearGradient id="grad1" x1="10" y1="15" x2="45" y2="85" gradientUnits="userSpaceOnUse">
              <stop stopColor="#00A3FF" />
              <stop offset="1" stopColor="#0051FF" />
            </linearGradient>
            <linearGradient id="grad2" x1="38" y1="15" x2="73" y2="85" gradientUnits="userSpaceOnUse">
              <stop stopColor="#00D2FF" />
              <stop offset="1" stopColor="#0070FF" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    ),
    { ...size }
  );
}
