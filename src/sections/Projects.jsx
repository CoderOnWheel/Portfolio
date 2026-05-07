import { useState } from "react";
import SectionTitle from "../components/SectionTitle";
import useScrollReveal from "../hooks/useScrollReveal";
import PROJECTS from "../data/projects";

function ProjectCard({ project, index, isOpen, onToggle }) {
  const [ref, visible] = useScrollReveal();
  const { title, stack, problem, approach, impact, github, color } = project;

  return (
    <div
      ref={ref}
      onClick={onToggle}
      style={{
        padding: "28px 32px",
        background: "var(--surface)",
        border: `1px solid ${isOpen ? color + "55" : "var(--border)"}`,
        borderRadius: 14,
        cursor: "pointer",
        opacity: visible ? 1 : 0,
        transform: visible ? "none" : "translateY(28px)",
        transition: `all 0.6s ease ${index * 0.1}s`,
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Top accent line that grows on open */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: isOpen ? "100%" : 0,
          height: 2,
          background: `linear-gradient(90deg, ${color}, transparent)`,
          transition: "width 0.5s ease",
        }}
      />

      {/* Header row */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          flexWrap: "wrap",
          gap: 16,
        }}
      >
        <div>
          <h3
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(16px, 2.5vw, 22px)",
              color: "var(--text)",
              margin: "0 0 10px",
              fontWeight: 700,
            }}
          >
            {title}
          </h3>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {stack.map((s) => (
              <span
                key={s}
                style={{
                  padding: "3px 10px",
                  background: `${color}15`,
                  border: `1px solid ${color}35`,
                  borderRadius: 20,
                  fontFamily: "var(--font-mono)",
                  fontSize: 11,
                  color,
                }}
              >
                {s}
              </span>
            ))}
          </div>
        </div>
        <span
          style={{
            color: "rgba(255,255,255,0.3)",
            fontSize: 20,
            transition: "transform 0.3s",
            transform: isOpen ? "rotate(45deg)" : "none",
          }}
        >
          +
        </span>
      </div>

      {/* Expanded detail panel */}
      {isOpen && (
        <div
          style={{
            marginTop: 28,
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: 24,
          }}
          onClick={(e) => e.stopPropagation()}
        >
          {[
            { label: "🔴 Problem",  text: problem  },
            { label: "🔵 Approach", text: approach },
            { label: "🟢 Impact",   text: impact   },
          ].map(({ label, text }) => (
            <div
              key={label}
              style={{
                padding: 16,
                background: "rgba(0,0,0,0.25)",
                borderRadius: 8,
                border: "1px solid rgba(255,255,255,0.05)",
              }}
            >
              <div
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: 11,
                  color,
                  letterSpacing: 1,
                  marginBottom: 10,
                }}
              >
                {label}
              </div>
              <p
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: 14,
                  color: "var(--text-muted)",
                  lineHeight: 1.7,
                  margin: 0,
                }}
              >
                {text}
              </p>
            </div>
          ))}

          {/* GitHub link */}
          <div
            style={{
              gridColumn: "1 / -1",
              display: "flex",
              gap: 12,
              marginTop: 8,
            }}
          >
            <a
              href={github}
              target="_blank"
              rel="noreferrer"
              style={{
                padding: "10px 20px",
                background: `${color}20`,
                border: `1px solid ${color}50`,
                borderRadius: 6,
                color,
                textDecoration: "none",
                fontFamily: "var(--font-mono)",
                fontSize: 11,
                letterSpacing: 1,
              }}
            >
              ⌥ VIEW ON GITHUB
            </a>
          </div>
        </div>
      )}
    </div>
  );
}

function Projects() {
  const [activeIndex, setActiveIndex] = useState(null);

  const handleToggle = (i) =>
    setActiveIndex(activeIndex === i ? null : i);

  return (
    <section id="Projects" style={{ padding: "100px 5vw" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <SectionTitle>Projects</SectionTitle>
        <div style={{ display: "flex", flexDirection: "column", gap: 32 }}>
          {PROJECTS.map((project, i) => (
            <ProjectCard
              key={project.title}
              project={project}
              index={i}
              isOpen={activeIndex === i}
              onToggle={() => handleToggle(i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
