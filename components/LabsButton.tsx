"use client";

export function LabsButton() {
  return (
    <a
      href="https://hastandart-labs.vercel.app"
      target="_blank"
      rel="noopener noreferrer"
      title="Hastandart Labs"
      style={{
        position: "fixed",
        top: "16px",
        left: "16px",
        zIndex: 9999,
        display: "flex",
        alignItems: "center",
        gap: "6px",
        padding: "6px 12px",
        borderRadius: "20px",
        backgroundColor: "rgba(60,18,8,0.55)",
        border: "1px solid rgba(196,149,106,0.4)",
        color: "rgba(196,149,106,0.9)",
        fontSize: "11px",
        fontWeight: "700",
        letterSpacing: "0.15em",
        textTransform: "uppercase",
        textDecoration: "none",
        backdropFilter: "blur(8px)",
        transition: "all 0.2s ease",
        cursor: "pointer",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.backgroundColor = "rgba(60,18,8,0.85)";
        e.currentTarget.style.borderColor = "rgba(196,149,106,0.9)";
        e.currentTarget.style.color = "#C4956A";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.backgroundColor = "rgba(60,18,8,0.55)";
        e.currentTarget.style.borderColor = "rgba(196,149,106,0.4)";
        e.currentTarget.style.color = "rgba(196,149,106,0.9)";
      }}
    >
      ◆ Labs
    </a>
  );
}
