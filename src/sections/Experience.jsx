import SectionTitle from "../components/SectionTitle";
import useScrollReveal from "../hooks/useScrollReveal";
import EXPERIENCE from "../data/experience";

function ExperienceItem({ exp, index }) {
  const [ref, visible] = useScrollReveal();

  return (
    <div
      ref={ref}
      style={{
        paddingLeft: 32,
        paddingBottom: 48,
        position: "relative",
        opacity: visible ? 1 : 0,
        transform: visible ? "none" : "translateX(-20px)",
        transition: `all 0.6s ease ${index * 0.15}s`,
      }}
    >
      {/* Timeline dot */}
      <div
        style={{
          position: "absolute",
          left: -5,
          top: 4,
          width: 12,
          height: 12,
          borderRadius: "50%",
          background: exp.color,
          boxShadow: `0 0 12px ${exp.color}`,
        }}
      />

      {/* Period + location */}
      <div style={{ marginBottom: 6 }}>
        <span
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: 11,
            color: exp.color,
            letterSpacing: 1,
          }}
        >
          {exp.period}
        </span>
        <span
          style={{
            marginLeft: 12,
            fontFamily: "var(--font-mono)",
            fontSize: 11,
            color: "var(--text-dim)",
          }}
        >
          {exp.location}
        </span>
      </div>

      <h3
        style={{
          fontFamily: "var(--font-display)",
          fontSize: "clamp(16px, 2.5vw, 20px)",
          color: "var(--text)",
          margin: "0 0 4px",
          fontWeight: 700,
        }}
      >
        {exp.role}
      </h3>
      <div
        style={{
          fontFamily: "var(--font-body)",
          color: "rgba(255,255,255,0.4)",
          fontSize: 14,
          marginBottom: 16,
        }}
      >
        {exp.company}
      </div>

      <ul
        style={{
          margin: 0,
          padding: 0,
          listStyle: "none",
          display: "flex",
          flexDirection: "column",
          gap: 8,
        }}
      >
        {exp.points.map((pt) => (
          <li
            key={pt}
            style={{
              fontFamily: "var(--font-body)",
              color: "rgba(255,255,255,0.6)",
              fontSize: 14,
              lineHeight: 1.6,
              display: "flex",
              gap: 10,
              alignItems: "flex-start",
            }}
          >
            <span
              style={{
                color: "var(--cyan)",
                marginTop: 6,
                flexShrink: 0,
              }}
            >
              ▸
            </span>
            {pt}
          </li>
        ))}
      </ul>
    </div>
  );
}

function Experience() {
  return (
    <section
      id="Experience"
      style={{
        padding: "100px 5vw",
        background: "rgba(167,139,250,0.02)",
        borderTop: "1px solid var(--border)",
        borderBottom: "1px solid var(--border)",
      }}
    >
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <SectionTitle>Experience</SectionTitle>

        <div style={{ position: "relative", paddingLeft: 24 }}>
          {/* Vertical timeline line */}
          <div
            style={{
              position: "absolute",
              left: 0,
              top: 8,
              bottom: 8,
              width: 2,
              background:
                "linear-gradient(180deg, var(--cyan), var(--violet), transparent)",
            }}
          />

          {EXPERIENCE.map((exp, i) => (
            <ExperienceItem key={exp.role} exp={exp} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Experience;
