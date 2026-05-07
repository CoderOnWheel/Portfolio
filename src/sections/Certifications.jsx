import SectionTitle from "../components/SectionTitle";
import useScrollReveal from "../hooks/useScrollReveal";
import CERTIFICATIONS from "../data/certifications";

function CertCard({ cert, delay }) {
  const [ref, visible] = useScrollReveal();
  const isComplete = cert.status === "Completed";

  return (
    <div
      ref={ref}
      style={{
        padding: 24,
        background: "var(--surface)",
        border: `1px solid ${cert.color}25`,
        borderRadius: 12,
        opacity: visible ? 1 : 0,
        transform: visible ? "none" : "translateY(20px)",
        transition: `all 0.5s ease ${delay}s`,
      }}
    >
      {/* Status badge */}
      <div style={{ marginBottom: 12 }}>
        <span
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: 10,
            padding: "3px 10px",
            background: isComplete
              ? "rgba(52,211,153,0.15)"
              : "rgba(245,158,11,0.15)",
            color: isComplete ? "var(--green)" : "var(--amber)",
            borderRadius: 20,
            border: `1px solid ${isComplete ? "#34d39930" : "#f59e0b30"}`,
          }}
        >
          {cert.status.toUpperCase()}
        </span>
      </div>

      <h4
        style={{
          fontFamily: "var(--font-body)",
          fontWeight: 700,
          color: "var(--text)",
          margin: "0 0 6px",
          fontSize: 15,
        }}
      >
        {cert.name}
      </h4>
      <div
        style={{
          fontFamily: "var(--font-mono)",
          fontSize: 11,
          color: cert.color,
        }}
      >
        {cert.issuer}
      </div>
    </div>
  );
}

function Certifications() {
  return (
    <section
      id="Certifications"
      style={{
        padding: "100px 5vw",
        background: "rgba(255,255,255,0.01)",
        borderTop: "1px solid var(--border)",
        borderBottom: "1px solid var(--border)",
      }}
    >
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <SectionTitle>Certifications</SectionTitle>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            gap: 20,
          }}
        >
          {CERTIFICATIONS.map((cert, i) => (
            <CertCard key={cert.name} cert={cert} delay={i * 0.1} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Certifications;
