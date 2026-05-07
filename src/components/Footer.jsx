function Footer() {
  return (
    <footer
      style={{
        borderTop: "1px solid rgba(255,255,255,0.06)",
        padding: "28px 5vw",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        flexWrap: "wrap",
        gap: 12,
      }}
    >
      <span
        style={{
          fontFamily: "var(--font-mono)",
          color: "var(--text-dim)",
          fontSize: 12,
        }}
      >
        © 2025 Mihir Shirsath. Built with Claude
      </span>
      <span
        style={{
          fontFamily: "var(--font-mono)",
          color: "var(--text-dim)",
          fontSize: 12,
        }}
      >
        Mumbai, India
      </span>
    </footer>
  );
}

export default Footer;
