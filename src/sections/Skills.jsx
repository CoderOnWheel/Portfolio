import SectionTitle from "../components/SectionTitle";
import useScrollReveal from "../hooks/useScrollReveal";
import SKILLS from "../data/skills";

function SkillCard({ category, color, items, delay }) {
  const [ref, visible] = useScrollReveal();

  return (
    <div
      ref={ref}
      style={{
        padding: "24px 24px 20px",
        background: "var(--surface)",
        border: `1px solid ${color}22`,
        borderRadius: 12,
        opacity: visible ? 1 : 0,
        transform: visible ? "none" : "translateY(24px)",
        transition: `all 0.6s ease ${delay}s`,
      }}
    >
      <div
        style={{
          fontFamily: "var(--font-mono)",
          fontSize: 11,
          color,
          letterSpacing: 2,
          marginBottom: 16,
          textTransform: "uppercase",
        }}
      >
        {category}
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
        {items.map((item) => (
          <span
            key={item}
            style={{
              padding: "5px 12px",
              background: `${color}12`,
              border: `1px solid ${color}30`,
              borderRadius: 20,
              fontFamily: "var(--font-body)",
              fontSize: 13,
              color: "rgba(255,255,255,0.8)",
            }}
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

function Skills() {
  return (
    <section
      id="Skills"
      style={{
        padding: "100px 5vw",
        background: "rgba(0,212,255,0.02)",
        borderTop: "1px solid var(--border)",
        borderBottom: "1px solid var(--border)",
      }}
    >
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <SectionTitle>Tech Stack</SectionTitle>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: 24,
          }}
        >
          {SKILLS.map((skill, i) => (
            <SkillCard key={skill.category} {...skill} delay={i * 0.08} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
