import { useState, useEffect } from "react";
import CONFIG from "../data/config";

function Hero({ scrollTo }) {
  const [typed, setTyped] = useState("");
  const fullRole = CONFIG.role;

  // Typewriter effect
  useEffect(() => {
    let i = 0;
    const timer = setInterval(() => {
      i++;
      setTyped(fullRole.slice(0, i));
      if (i >= fullRole.length) clearInterval(timer);
    }, 45);
    return () => clearInterval(timer);
  }, [fullRole]);

  return (
    <section
      id="Hero"
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        overflow: "hidden",
        padding: "0 5vw",
      }}
    >
      {/* Animated dot-grid background */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(rgba(0,212,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(0,212,255,0.04) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
          zIndex: 0,
        }}
      />

      {/* Glow orb — right */}
      <div
        style={{
          position: "absolute",
          top: "20%",
          left: "60%",
          width: 400,
          height: 400,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(0,212,255,0.12), transparent 70%)",
          filter: "blur(40px)",
          zIndex: 0,
        }}
      />
      {/* Glow orb — left */}
      <div
        style={{
          position: "absolute",
          bottom: "15%",
          left: "10%",
          width: 300,
          height: 300,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(167,139,250,0.1), transparent 70%)",
          filter: "blur(40px)",
          zIndex: 0,
        }}
      />

      {/* Content */}
      <div style={{ position: "relative", zIndex: 1, maxWidth: 800 }}>
        <p
          style={{
            fontFamily: "var(--font-mono)",
            color: "var(--cyan)",
            fontSize: 13,
            letterSpacing: 3,
            marginBottom: 20,
            opacity: 0.9,
          }}
        >
          &gt;_ HELLO, WORLD
        </p>

        <h1
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(42px, 8vw, 88px)",
            fontWeight: 800,
            color: "var(--text)",
            margin: "0 0 8px",
            lineHeight: 1,
            letterSpacing: -3,
          }}
        >
          {CONFIG.name}
        </h1>

        {/* Typewriter role */}
        <div
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "clamp(14px, 2.5vw, 20px)",
            color: "var(--cyan)",
            margin: "16px 0 24px",
            minHeight: 28,
          }}
        >
          {typed}
          <span className="cursor-blink">|</span>
        </div>

        <p
          style={{
            fontFamily: "var(--font-body)",
            color: "var(--text-muted)",
            fontSize: "clamp(14px, 2vw, 17px)",
            lineHeight: 1.7,
            maxWidth: 520,
            margin: "0 0 40px",
          }}
        >
          {CONFIG.tagline}
        </p>

        {/* CTA buttons */}
        <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
          <button
            onClick={() => scrollTo("Projects")}
            onMouseEnter={(e) =>
              (e.currentTarget.style.transform = "translateY(-2px)")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.transform = "none")
            }
            style={{
              padding: "13px 28px",
              background: "var(--cyan)",
              border: "none",
              borderRadius: 6,
              color: "#050a14",
              fontFamily: "var(--font-mono)",
              fontSize: 13,
              fontWeight: 700,
              cursor: "pointer",
              letterSpacing: 1,
              transition: "all 0.2s",
            }}
          >
            VIEW PROJECTS
          </button>
          <a
            href={CONFIG.github}
            target="_blank"
            rel="noreferrer"
            onMouseEnter={(e) =>
              (e.currentTarget.style.borderColor = "var(--cyan)")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.borderColor = "rgba(255,255,255,0.25)")
            }
            style={{
              padding: "13px 28px",
              background: "transparent",
              border: "1px solid rgba(255,255,255,0.25)",
              borderRadius: 6,
              color: "var(--text)",
              fontFamily: "var(--font-mono)",
              fontSize: 13,
              cursor: "pointer",
              letterSpacing: 1,
              textDecoration: "none",
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              transition: "all 0.2s",
            }}
          >
            ⌥ GITHUB
          </a>
        </div>

        {/* Stat counters */}
        <div
          style={{
            display: "flex",
            gap: 40,
            marginTop: 56,
            flexWrap: "wrap",
          }}
        >
          {CONFIG.stats.map(({ value, label }) => (
            <div key={label}>
              <div
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: 28,
                  fontWeight: 800,
                  color: "var(--cyan)",
                }}
              >
                {value}
              </div>
              <div
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: 12,
                  color: "var(--text-dim)",
                  marginTop: 2,
                }}
              >
                {label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Hero;
