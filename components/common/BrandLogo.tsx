import Image from "next/image";
import { SITE_CONFIG } from "@/lib/site-config";

const LOGO_SIZES = {
  sm: {
    mark: { width: 36, height: 30 },
    wordmark: { width: 101, height: 22 },
    gap: "2px",
  },
  md: {
    mark: { width: 48, height: 40 },
    wordmark: { width: 134, height: 29 },
    gap: "2px",
  },
  lg: {
    mark: { width: 60, height: 50 },
    wordmark: { width: 166, height: 36 },
    gap: "2px",
  },
} as const;

export type BrandLogoSize = keyof typeof LOGO_SIZES;

export function BrandLogo({
  size = "lg",
  priority = false,
}: {
  size?: BrandLogoSize;
  priority?: boolean;
}) {
  const dims = LOGO_SIZES[size];

  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: dims.gap,
        lineHeight: 0,
        flexShrink: 0,
      }}
    >
      <Image
        src="/assets/logo-mark.png"
        alt=""
        aria-hidden="true"
        width={dims.mark.width}
        height={dims.mark.height}
        priority={priority}
        style={{ display: "block", height: "auto", flexShrink: 0 }}
      />
      <Image
        src="/assets/logo-wordmark.png"
        alt=""
        aria-hidden="true"
        width={dims.wordmark.width}
        height={dims.wordmark.height}
        priority={priority}
        style={{ display: "block", height: "auto", flexShrink: 0 }}
      />
      <span className="sr-only">{SITE_CONFIG.brandName}</span>
    </span>
  );
}
