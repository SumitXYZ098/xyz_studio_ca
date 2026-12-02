import { SITE_CONFIG } from "@/lib/site-config";

export function CheckIcon({
  color = SITE_CONFIG.accent,
  size = 20,
}: {
  color?: string;
  size?: number;
}) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{ flex: "none", marginTop: "2px" }}
    >
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

export function SearchIcon({ color = "#5E544A" }: { color?: string }) {
  return (
    <svg
      aria-hidden="true"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth="2.5"
      strokeLinecap="round"
      style={{ flex: "none" }}
    >
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </svg>
  );
}
