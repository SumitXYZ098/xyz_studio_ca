"use client";

import { useSearchParams } from "next/navigation";
import { SITE_CONFIG } from "@/lib/site-config";

export default function ThankYouRef() {
  const searchParams = useSearchParams();
  const refId = searchParams.get("ref");
  const type = searchParams.get("type");

  if (!refId && !type) {
    return null;
  }

  return (
    <div
      style={{
        display: "inline-flex",
        flexWrap: "wrap",
        gap: "10px",
        alignItems: "center",
        padding: "10px 18px",
        borderRadius: "999px",
        background: "#211C18",
        border: "1px solid #3A322B",
        fontSize: "14px",
        color: "#EFE8E0",
        marginBottom: "24px",
      }}
    >
      {refId && (
        <span>
          Reference:{" "}
          <strong style={{ color: SITE_CONFIG.accent }}>{refId}</strong>
        </span>
      )}
      {type && (
        <span style={{ color: "#A89B8E" }}>· Request type: {type}</span>
      )}
    </div>
  );
}
