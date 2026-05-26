import { useEffect, useState } from "react";

export default function BackToTopButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (!visible) return null;

  return (
    <button
      onClick={scrollToTop}
      aria-label="Back to top"
      style={{
        position: "fixed",
        bottom: "24px",
        right: "24px",
        width: "44px",
        height: "44px",
        background: "#0a0a0a",
        border: "1px solid rgba(57,255,20,0.4)",
        color: "#39ff14",
        cursor: "pointer",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 1000,
        transition: "all 0.2s",
        boxShadow: "0 0 12px rgba(57,255,20,0.2)",
        fontSize: "1.1rem",
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLButtonElement).style.background = "rgba(57,255,20,0.1)";
        (e.currentTarget as HTMLButtonElement).style.boxShadow = "0 0 20px rgba(57,255,20,0.4)";
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLButtonElement).style.background = "#0a0a0a";
        (e.currentTarget as HTMLButtonElement).style.boxShadow = "0 0 12px rgba(57,255,20,0.2)";
      }}
    >
      ↑
    </button>
  );
}
