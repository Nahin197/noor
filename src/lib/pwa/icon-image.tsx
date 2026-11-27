import { ImageResponse } from "next/og";

export function renderNoorIconImage(
  dimension: number,
  options?: { maskable?: boolean; borderRadius?: number }
) {
  const maskable = options?.maskable ?? false;
  const radius =
    options?.borderRadius ??
    (maskable ? 0 : Math.round(dimension * 0.22));
  const svgSize = Math.round(dimension * (maskable ? 0.54 : 0.62));
  const borderWidth = Math.max(2, Math.round(dimension * 0.02));

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#123D32",
          borderRadius: radius,
          border: maskable
            ? "none"
            : `${borderWidth}px solid rgba(198, 167, 106, 0.5)`,
        }}
      >
        <svg
          width={svgSize}
          height={svgSize}
          viewBox="0 0 64 64"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M37.2 15.8C27.85 16.2 20.4 23.91 20.4 33.36C20.4 43.06 28.26 50.92 37.96 50.92C42.24 50.92 46.16 49.39 49.21 46.84C46.88 47.71 44.36 48.18 41.73 48.18C32.25 48.18 24.56 40.49 24.56 31.01C24.56 24.16 28.57 18.25 34.38 15.5C35.3 15.65 36.24 15.76 37.2 15.8Z"
            fill="#FAF8F2"
          />
          <path
            d="M44 19L45.55 22.95L49.5 24.5L45.55 26.05L44 30L42.45 26.05L38.5 24.5L42.45 22.95L44 19Z"
            fill="#C6A76A"
          />
        </svg>
      </div>
    ),
    {
      width: dimension,
      height: dimension,
    }
  );
}
