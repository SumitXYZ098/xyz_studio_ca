import React from "react";

const PARTNER_ITEMS = [
  {
    key: "google",
    label: "Google Partner",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
        <path
          fill="#4285F4"
          d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82Z"
        />
        <path
          fill="#34A853"
          d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24Z"
        />
        <path
          fill="#FBBC05"
          d="M5.27 14.29c-.24-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09Z"
        />
        <path
          fill="#EA4335"
          d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96Z"
        />
      </svg>
    ),
  },
  {
    key: "meta",
    label: "Meta Partner",
    icon: (
      <svg width="22" height="16" viewBox="0 0 28 18" fill="none" aria-hidden="true">
        <path
          d="M2.2 12.2C2.2 14.3 3.7 15.8 5.6 15.8C8.3 15.8 10.8 12.4 12.7 9.1C14.7 12.4 17.2 15.8 19.9 15.8C21.8 15.8 23.3 14.3 23.3 12.2C23.3 8.1 19.8 2.2 16.5 2.2C14.4 2.2 12.9 4.1 11.7 6.2C10.5 4.1 9 2.2 6.9 2.2C3.6 2.2 2.2 8.1 2.2 12.2Z"
          stroke="#0668E1"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    key: "shopify",
    label: "Shopify Partner",
    icon: (
      <svg width="20" height="22" viewBox="0 0 24 26" fill="none" aria-hidden="true">
        <path
          d="M19.5 6.2L17.4 5.9C17.1 3.7 15.3 2 13 2C12.7 2 12.3 2 12 2.1C11.4 1.4 10.5 1 9.5 1C7.3 1 5.6 2.9 5.3 5.5L3.2 5.9L2 22.8L15.4 25L22 23.3L19.5 6.2Z"
          fill="#95BF47"
        />
        <path
          d="M15.4 25L22 23.3L19.5 6.2L17.4 5.9C17.2 4.3 16.3 2.9 15 2.3V25H15.4Z"
          fill="#5E8E3E"
        />
        <path
          d="M12.3 10.6L11.6 12.7C11.6 12.7 10.9 12.3 10.1 12.3C8.9 12.3 8.9 13.1 8.9 13.3C8.9 14.3 11.6 14.7 11.6 17.1C11.6 19 10.4 20.2 8.7 20.2C6.8 20.2 5.8 19 5.8 19L6.4 17C6.4 17 7.4 17.9 8.3 17.9C8.9 17.9 9.2 17.4 9.2 17.1C9.2 15.8 7 15.7 7 13.6C7 11.7 8.3 9.9 11 9.9C11.8 9.9 12.3 10.6 12.3 10.6Z"
          fill="#FFFFFF"
        />
      </svg>
    ),
  },
];

export function PartnerBadges({ badgeClassName }: { badgeClassName?: string }) {
  return (
    <>
      {PARTNER_ITEMS.map((item) => (
        <span
          key={item.key}
          className={badgeClassName}
          style={{
            height: "52px",
            minWidth: "155px",
            padding: "0 16px",
            background: "#FFFFFF",
            color: "#15120F",
            borderRadius: "12px",
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "9px",
            fontSize: "13px",
            fontWeight: 700,
            whiteSpace: "nowrap",
          }}
        >
          {item.icon}
          <span>{item.label}</span>
        </span>
      ))}
    </>
  );
}
