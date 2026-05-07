import { useState, useEffect } from "react";

function Navbar({ sections, activeSection, scrollTo }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navStyle = {
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    zIndex: 100,
    background: scrolled ? "rgba(5,10,20,0.92)" : "transparent",
    backdropFilter: scrolled ? "blur(16px)" : "none",
    borderBottom: scrolled ? "1px solid rgba(0,212,255,0.1)" : "none",
    transition: "all 0.4s ease",
    padding: "0 5vw",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    height: 64,
  };

  return (
    <nav style={navStyle}>
      {/* Logo */}
      <span
        style={{
          fontFamily: "var(--font-mono)",
          color: "var(--cyan)",
          fontSize: 18,
          fontWeight: 700,
          letterSpacing: 1,
        }}
      >
        MS<span style={{ color: "rgba(0,212,255,0.4)" }}>.</span>
      </span>

      {/* Desktop links */}
      <div className="desktop-nav" style={{ display: "flex", gap: 32 }}>
        {sections.map((s) => (
          <button
            key={s}
            onClick={() => scrollTo(s)}
            style={{
              background: "none",
              border: "none",
              color: activeSection === s ? "var(--cyan)" : "rgba(255,255,255,0.6)",
              cursor: "pointer",
              fontFamily: "var(--font-mono)",
              fontSize: 12,
              letterSpacing: 1,
              textTransform: "uppercase",
              transition: "color 0.2s",
              padding: "4px 0",
              borderBottom:
                activeSection === s
                  ? "1px solid var(--cyan)"
                  : "1px solid transparent",
            }}
          >
            {s}
          </button>
        ))}
      </div>

      {/* Mobile hamburger button */}
      <button
        className="mobile-menu-btn"
        onClick={() => setMenuOpen(!menuOpen)}
        style={{
          display: "none",
          background: "none",
          border: "none",
          color: "var(--cyan)",
          cursor: "pointer",
          fontSize: 22,
        }}
      >
        {menuOpen ? "✕" : "☰"}
      </button>

      {/* Mobile dropdown menu */}
      {menuOpen && (
        <div
          style={{
            position: "fixed",
            top: 64,
            left: 0,
            right: 0,
            background: "rgba(5,10,20,0.98)",
            padding: "16px 5vw 24px",
            display: "flex",
            flexDirection: "column",
            gap: 16,
            zIndex: 99,
          }}
        >
          {sections.map((s) => (
            <button
              key={s}
              onClick={() => {
                scrollTo(s);
                setMenuOpen(false);
              }}
              style={{
                background: "none",
                border: "none",
                color:
                  activeSection === s
                    ? "var(--cyan)"
                    : "rgba(255,255,255,0.7)",
                cursor: "pointer",
                fontFamily: "var(--font-mono)",
                fontSize: 14,
                textAlign: "left",
                padding: "8px 0",
                borderBottom: "1px solid rgba(255,255,255,0.06)",
              }}
            >
              {s}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
}

export default Navbar;
