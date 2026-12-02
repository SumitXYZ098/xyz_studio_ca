export interface FaqItem {
  q: string;
  a: string;
}

export function FaqSection({
  id = "faq",
  headingId = "faq-h",
  title,
  faqs,
  borderTop = false,
}: {
  id?: string;
  headingId?: string;
  title: string;
  faqs: readonly FaqItem[];
  borderTop?: boolean;
}) {
  return (
    <section
      id={id}
      aria-labelledby={headingId}
      style={{
        background: "#FBF4EC",
        color: "#15120F",
        borderTop: borderTop ? "1px solid #EFDFCD" : undefined,
      }}
    >
      <div className="xyz-container xyz-sec-pad">
        <h2
          id={headingId}
          className="xyz-h2-48"
          style={{
            margin: "0 0 32px",
            fontSize: "48px",
            lineHeight: 1.08,
            letterSpacing: "-0.03em",
          }}
        >
          {title}
        </h2>
        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          {faqs.map((item, idx) => (
            <details
              key={item.q}
              open={idx === 0}
              style={{
                background: "#FFFFFF",
                borderRadius: "18px",
                padding: "20px 24px",
              }}
            >
              <summary
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  gap: "16px",
                  fontWeight: 700,
                  fontSize: "18px",
                }}
              >
                {item.q}
                <span
                  className="chev"
                  aria-hidden="true"
                  style={{
                    fontSize: "26px",
                    lineHeight: 1,
                    transition: "transform .2s",
                  }}
                >
                  +
                </span>
              </summary>
              <p style={{ margin: "12px 0 0", color: "#4A4038" }}>{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
