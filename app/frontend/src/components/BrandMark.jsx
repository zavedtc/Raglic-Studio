import React from "react";

// Brand mark: rounded frame with an orange AI sparkle (same artwork as assets/branding/logo/mark.svg).
// The sparkle stays orange; the frame follows currentColor so the mark works in every theme.
export default function BrandMark({ size = 24, className, title = "Raglic Studio" }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 100 100" role="img" aria-label={title}>
      <rect x="7" y="7" width="86" height="86" rx="27" fill="none" stroke="currentColor" strokeWidth="8" />
      <path fill="#ff6a3d" d="M50 21C53.2 38 62 46.8 79 50C62 53.2 53.2 62 50 79C46.8 62 38 53.2 21 50C38 46.8 46.8 38 50 21Z" />
    </svg>
  );
}
