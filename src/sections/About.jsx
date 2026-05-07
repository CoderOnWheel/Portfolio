import SectionTitle from "../components/SectionTitle";
import useScrollReveal from "../hooks/useScrollReveal";
import CONFIG from "../data/config";

const HIGHLIGHTS = [
  {
    icon: "⚡",
    label: "Backend & Data Engineering",
    desc: "REST APIs, distributed systems, ETL pipelines",
  },
  {
    icon: "☁️",
    label: "Cloud Architecture",
    desc: "AWS (S3, Redshift, Glue, EMR, EC2), Snowflake",
  },
  {
    icon: "📊",
    label: "Analytics & BI",
    desc: "Power BI, KPI dashboards, business intelligence",
  },
  {
    icon: "🔧",
    label: "Big Data Processing",
    desc: "PySpark, Databricks, Spark SQL at scale",
  },
];

function About() {
  const [ref, visible] = useScrollReveal();

  return (
    <section
      id="About"
      style={{ padding: "100px 5vw", maxWidth: 1100, margin: "0 auto" }}
    >
      <SectionTitle>About Me</SectionTitle>

      <div
        ref={ref}
        className="two-col"
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 48,
          opacity: visible ? 1 : 0,
          transform: visible ? "none" : "translateY(32px)",
          transition: "all 0.7s ease",
        }}
      >
        {/* Left — bio */}
        <div>
          <p
            style={{
              fontFamily: "var(--font-body)",
              color: "rgba(255,255,255,0.72)",
              fontSize: 16,
              lineHeight: 1.85,
              marginBottom: 20,
            }}
          >
            I'm a{" "}
            <span style={{ color: "var(--cyan)" }}>
              Data Engineer & Analytics Professional
            </span>{" "}
            based in Mumbai, focused on building scalable data systems, automated
            pipelines, and intelligent backends that turn raw data into business
            value.
          </p>
          <p
            style={{
              fontFamily: "var(--font-body)",
              color: "var(--text-muted)",
              fontSize: 15,
              lineHeight: 1.85,
            }}
          >
            Over the past 2+ years as a freelance engineer, I've processed 300GB+
            of structured data, improved system performance by 30%+, and eliminated
            40% of manual reporting effort through smart automation. I work across
            the full data stack — from raw ingestion to polished dashboards.
          </p>

          <div
            style={{
              marginTop: 32,
              display: "flex",
              gap: 16,
              flexWrap: "wrap",
            }}
          >
            <a
              href={CONFIG.linkedin}
              target="_blank"
              rel="noreferrer"
              style={{
                padding: "10px 20px",
                border: "1px solid rgba(0,212,255,0.4)",
                borderRadius: 6,
                color: "var(--cyan)",
                textDecoration: "none",
                fontFamily: "var(--font-mono)",
                fontSize: 11,
                letterSpacing: 1,
              }}
            >
              LINKEDIN ↗
            </a>
            <a
              href={CONFIG.github}
              target="_blank"
              rel="noreferrer"
              style={{
                padding: "10px 20px",
                border: "1px solid rgba(255,255,255,0.15)",
                borderRadius: 6,
                color: "rgba(255,255,255,0.7)",
                textDecoration: "none",
                fontFamily: "var(--font-mono)",
                fontSize: 11,
                letterSpacing: 1,
              }}
            >
              GITHUB ↗
            </a>
          </div>
        </div>

        {/* Right — highlights */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {HIGHLIGHTS.map(({ icon, label, desc }) => (
            <div
              key={label}
              style={{
                padding: "16px 20px",
                background: "var(--surface)",
                border: "1px solid var(--border)",
                borderRadius: 10,
                display: "flex",
                gap: 16,
                alignItems: "flex-start",
              }}
            >
              <span style={{ fontSize: 20 }}>{icon}</span>
              <div>
                <div
                  style={{
                    fontFamily: "var(--font-body)",
                    fontWeight: 600,
                    color: "var(--text)",
                    fontSize: 14,
                    marginBottom: 3,
                  }}
                >
                  {label}
                </div>
                <div
                  style={{
                    fontFamily: "var(--font-body)",
                    color: "rgba(255,255,255,0.4)",
                    fontSize: 13,
                  }}
                >
                  {desc}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default About;
