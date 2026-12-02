export function PageLoadingShell() {
  return (
    <div
      aria-busy="true"
      aria-label="Loading page content"
      style={{
        background: "#15120F",
        color: "#FDF9F4",
        minHeight: "65vh",
        padding: "48px 24px",
      }}
    >
      <div
        className="xyz-container"
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "18px",
        }}
      >
        <div
          style={{
            width: "180px",
            height: "14px",
            borderRadius: "999px",
            background: "#2C2520",
          }}
        />
        <div
          style={{
            width: "min(620px, 90%)",
            height: "44px",
            borderRadius: "14px",
            background: "#211C18",
          }}
        />
        <div
          style={{
            width: "min(520px, 80%)",
            height: "20px",
            borderRadius: "10px",
            background: "#211C18",
          }}
        />
        <div
          style={{
            marginTop: "12px",
            height: "260px",
            borderRadius: "24px",
            background: "#211C18",
            border: "1px solid #2C2520",
          }}
        />
      </div>
    </div>
  );
}
