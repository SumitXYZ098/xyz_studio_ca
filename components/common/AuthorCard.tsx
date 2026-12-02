import Link from "next/link";

export function AuthorCard({ text }: { text: string }) {
  return (
    <section
      aria-label="About this page"
      style={{ background: "#FBF4EC", color: "#15120F" }}
    >
      <div
        className="xyz-container"
        style={{ paddingBottom: "80px" }}
      >
        <div
          style={{
            background: "#FFFFFF",
            borderRadius: "20px",
            padding: "20px 22px",
            display: "flex",
            flexWrap: "wrap",
            gap: "16px",
            alignItems: "center",
          }}
        >
          <span
            aria-hidden="true"
            style={{
              width: "52px",
              height: "52px",
              borderRadius: "26px",
              background: "#EFDFCD",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: 800,
              color: "#5E544A",
            }}
          >
            [ ]
          </span>
          <p
            style={{
              flex: "1 1 300px",
              margin: 0,
              fontSize: "15px",
              color: "#4A4038",
            }}
          >
            {text}
          </p>
          <Link
            href="/about"
            style={{ color: "#15120F", fontWeight: 700, fontSize: "15px" }}
          >
            Meet the team →
          </Link>
        </div>
      </div>
    </section>
  );
}
