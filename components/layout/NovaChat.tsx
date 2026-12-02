"use client";

import Link from "next/link";
import { useState } from "react";
import { validateChatLeadMessage } from "@/lib/form-validation";
import { SITE_CONFIG } from "@/lib/site-config";

interface ChatMessage {
  me: boolean;
  text: string;
}

const CANNED_REPLIES: Record<string, string> = {
  audit:
    "Great choice! Our free audit covers your website, Google presence, social media and ads. Head to our contact page, or leave your email here and we'll send it within 48 hours.",
  price: `Websites start at $2,800, SEO and social media from $1,200/month, and ads management from $1,200/month. Every project gets a fixed written quote first.`,
  services:
    "We offer four services: project development (websites, apps, software), SEO (including local SEO, AEO and GEO), social media marketing and performance marketing on Google, Meta, LinkedIn and TikTok.",
  human: `No problem! A real person from our team will jump in shortly. Leave your name and email, or call us at ${SITE_CONFIG.phoneDisplay}.`,
};

function NovaAvatar({ size }: { size: number }) {
  const accent = SITE_CONFIG.accent;
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 120 120" fill="none">
      <circle cx="60" cy="60" r="58" fill="#2C2520" />
      <path d="M36 92c0-14 10.7-24 24-24s24 10 24 24v6H36v-6z" fill="#FDF9F4" />
      <rect x="50" y="78" width="20" height="12" rx="3" fill={accent} />
      <circle cx="60" cy="48" r="26" fill="#FDF9F4" />
      <rect x="40" y="36" width="40" height="26" rx="13" fill="#15120F" />
      <path d="M48 42c4-3 10-3 14-1" stroke={accent} strokeWidth="4" strokeLinecap="round" />
      <circle cx="70" cy="54" r="3" fill={accent} />
      <rect x="56" y="14" width="8" height="10" rx="4" fill="#FDF9F4" />
      <circle cx="60" cy="12" r="5" fill={accent} />
    </svg>
  );
}

export function NovaChat() {
  const [open, setOpen] = useState(false);
  const [seen, setSeen] = useState(false);
  const [msgs, setMsgs] = useState<ChatMessage[]>([]);
  const [draft, setDraft] = useState("");
  const [chatError, setChatError] = useState<string | null>(null);
  const accent = SITE_CONFIG.accent;

  const addExchange = (userText: string, key = "") => {
    const reply =
      CANNED_REPLIES[key] ||
      "Thanks for your message! A member of our team will reply shortly. Want to share your email so we can follow up?";
    setMsgs((prev) => [...prev, { me: true, text: userText }, { me: false, text: reply }]);
    setDraft("");
    setChatError(null);
  };

  const sendNow = () => {
    const err = validateChatLeadMessage(draft);
    if (err) {
      setChatError(err);
      return;
    }
    addExchange(draft.trim());
  };

  const allMsgs: ChatMessage[] = [
    {
      me: false,
      text: "Hi, I'm Nova, XYZ Studio's virtual astronaut. Ask me anything about websites, apps, SEO, social media or ads.",
    },
    ...msgs,
  ];

  const toggle = () => {
    setOpen((prev) => !prev);
    setSeen(true);
  };

  return (
    <>
      {open && (
        <div
          role="dialog"
          aria-label="Chat with Nova"
          className="xyz-chat-dialog"
          style={{
            background: "#FFFFFF",
            color: "#15120F",
            borderRadius: "24px",
            overflow: "hidden",
            boxShadow: "0 24px 70px rgba(0,0,0,.45)",
            display: "flex",
            flexDirection: "column",
            maxHeight: "560px",
          }}
        >
          <div
            style={{
              background: "#15120F",
              color: "#FFFFFF",
              padding: "16px 16px 14px",
              display: "flex",
              gap: "12px",
              alignItems: "center",
            }}
          >
            <span
              style={{
                flex: "none",
                width: "48px",
                height: "48px",
                borderRadius: "24px",
                overflow: "hidden",
              }}
            >
              <NovaAvatar size={48} />
            </span>
            <span style={{ flex: 1 }}>
              <span
                style={{
                  display: "block",
                  fontFamily: "var(--font-sora), Sora, sans-serif",
                  fontWeight: 800,
                  fontSize: "17px",
                }}
              >
                Nova · XYZ Studio
              </span>
              <span
                style={{
                  display: "inline-flex",
                  gap: "6px",
                  alignItems: "center",
                  fontSize: "13px",
                  color: "#D9D0C6",
                }}
              >
                <span
                  style={{
                    width: "8px",
                    height: "8px",
                    borderRadius: "4px",
                    background: "#22C55E",
                  }}
                />
                Usually replies in a few minutes
              </span>
            </span>
            <button
              type="button"
              onClick={toggle}
              aria-label="Close chat"
              style={{
                flex: "none",
                width: "40px",
                height: "40px",
                borderRadius: "20px",
                border: "1px solid #3A322B",
                background: "transparent",
                color: "#FFFFFF",
                fontSize: "20px",
                fontWeight: 700,
              }}
            >
              ×
            </button>
          </div>

          <div
            style={{
              flex: 1,
              overflowY: "auto",
              padding: "16px",
              display: "flex",
              flexDirection: "column",
              gap: "10px",
              background: "#FBF4EC",
              minHeight: "220px",
            }}
          >
            {allMsgs.map((m, idx) => (
              <div
                key={idx}
                style={{
                  alignSelf: m.me ? "flex-end" : "flex-start",
                  maxWidth: "82%",
                  background: m.me ? "#15120F" : "#FFFFFF",
                  color: m.me ? "#FFFFFF" : "#15120F",
                  borderRadius: "16px",
                  padding: "10px 14px",
                  fontSize: "15px",
                  lineHeight: 1.45,
                }}
              >
                {m.text}
              </div>
            ))}

            {msgs.length === 0 && (
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "8px",
                  marginTop: "4px",
                }}
              >
                {[
                  ["Get a free audit", "audit"],
                  ["Pricing", "price"],
                  ["Your services", "services"],
                  ["Talk to a human", "human"],
                ].map(([label, key]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => addExchange(label, key)}
                    style={{
                      minHeight: "40px",
                      padding: "8px 14px",
                      borderRadius: "999px",
                      border: "1px solid #15120F",
                      background: "#FFFFFF",
                      color: "#15120F",
                      fontWeight: 600,
                      fontSize: "14px",
                    }}
                  >
                    {label}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div
            style={{
              display: "flex",
              gap: "8px",
              padding: "10px 12px",
              borderTop: "1px solid #EFDFCD",
              background: "#FFFFFF",
            }}
          >
            <label
              htmlFor="nova-input"
              style={{
                position: "absolute",
                width: "1px",
                height: "1px",
                overflow: "hidden",
                clip: "rect(0 0 0 0)",
              }}
            >
              Message Nova
            </label>
            <input
              id="nova-input"
              type="text"
              placeholder="Type your message…"
              value={draft}
              onChange={(e) => {
                const v = e.target.value;
                setDraft(v);
                if (chatError) {
                  setChatError(validateChatLeadMessage(v));
                }
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter") sendNow();
              }}
              aria-invalid={!!chatError}
              style={{
                flex: 1,
                minWidth: 0,
                height: "46px",
                border: `1px solid ${chatError ? "#DC2626" : "#D9D0C6"}`,
                borderRadius: "999px",
                padding: "0 16px",
                fontSize: "15px",
                color: "#15120F",
              }}
            />
            <button
              type="button"
              onClick={sendNow}
              aria-label="Send message"
              style={{
                flex: "none",
                width: "46px",
                height: "46px",
                borderRadius: "23px",
                border: 0,
                background: accent,
                color: "#15120F",
                fontWeight: 800,
                fontSize: "18px",
              }}
            >
              →
            </button>
          </div>
          {chatError && (
            <p
              role="alert"
              style={{
                margin: 0,
                padding: "0 14px 6px",
                background: "#FFFFFF",
                fontSize: "12px",
                fontWeight: 600,
                color: "#B91C1C",
              }}
            >
              {chatError}
            </p>
          )}
          <p
            style={{
              margin: 0,
              padding: "0 14px 10px",
              background: "#FFFFFF",
              fontSize: "11px",
              color: "#5E544A",
            }}
          >
            Chats are handled as described in our{" "}
            <Link href="/privacy-policy" style={{ color: "#15120F" }}>
              Privacy Policy
            </Link>
            .
          </p>
        </div>
      )}

      <button
        type="button"
        onClick={toggle}
        aria-label={open ? "Close chat with Nova" : "Chat with Nova, our live agent"}
        aria-expanded={open}
        className="xyz-chat-fab"
        style={{
          display: "flex",
          alignItems: "center",
          gap: "10px",
          border: 0,
          background: "transparent",
          padding: 0,
        }}
      >
        {!open && !seen && (
          <span
            className="xyz-chat-tip"
            style={{
              background: "#FFFFFF",
              color: "#15120F",
              borderRadius: "999px",
              padding: "10px 14px",
              fontSize: "14px",
              fontWeight: 700,
              boxShadow: "0 10px 30px rgba(0,0,0,.3)",
            }}
          >
            Hi! I&apos;m Nova. Need help?
          </span>
        )}
        <span
          className="bob"
          style={{
            width: "68px",
            height: "68px",
            borderRadius: "34px",
            overflow: "hidden",
            border: `3px solid ${accent}`,
            boxShadow: "0 12px 30px rgba(0,0,0,.4)",
            background: "#2C2520",
            display: "block",
          }}
        >
          <NovaAvatar size={62} />
        </span>
      </button>
    </>
  );
}
