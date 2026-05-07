import SectionTitle from "../components/SectionTitle";
import useScrollReveal from "../hooks/useScrollReveal";
import CONFIG from "../data/config";

function ResumeCard({ icon, title, desc, btnText, btnHref, btnColor, borderColor, bgColor, download }) {
  return (
    <div
      style={{
        padding: 40,
        background: bgColor,
        border: `1px solid ${borderColor}`,
        borderRadius: 16,
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        gap: 20,
      }}
    >
      <div
        style={{
          width: 56,
          height: 56,
          borderRadius: 14,
          background: bgColor,
          border: `1px solid ${borderColor}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 24,
        }}
      >
        {icon}
      </div>

      <div>
        <h3
          style={{
            fontFamily: "var(--font-display)",
            color: "var(--text)",
            margin: "0 0 8px",
            fontSize: 20,
          }}
        >
          {title}
        </h3>
        <p
          style={{
            fontFamily: "var(--font-body)",
            color: "rgba(255,255,255,0.45)",
            fontSize: 14,
            margin: 0,
            lineHeight: 1.6,
          }}
        >
          {desc}
        </p>
      </div>

      <a
        href={btnHref}
        target={download ? "_self" : "_blank"}
        rel="noreferrer"
        download={download}
        style={{
          padding: "12px 24px",
          background: btnColor,
          border: "none",
          borderRadius: 8,
          color: "#050a14",
          fontFamily: "var(--font-mono)",
          fontSize: 12,
          fontWeight: 700,
          textDecoration: "none",
          letterSpacing: 1,
        }}
      >
        {btnText}
      </a>
    </div>
  );
}

function Resume() {
  const [ref, visible] = useScrollReveal();

  return (
    <section id="Resume" style={{ padding: "100px 5vw" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <SectionTitle>Resume</SectionTitle>

        <div
          ref={ref}
          className="two-col"
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 32,
            opacity: visible ? 1 : 0,
            transform: visible ? "none" : "translateY(28px)",
            transition: "all 0.6s ease",
          }}
        >
          <ResumeCard
            icon="📄"
            title="Download Resume"
            desc="Get my full resume with detailed experience, skills, and projects."
            btnText="↓ DOWNLOAD PDF"
            btnHref={CONFIG.resumeUrl}
            btnColor="var(--cyan)"
            borderColor="rgba(0,212,255,0.2)"
            bgColor="rgba(0,212,255,0.04)"
            download
          />
          <ResumeCard
            icon="💼"
            title="LinkedIn Profile"
            desc="View my full professional profile, endorsements, and recommendations."
            btnText="↗ OPEN LINKEDIN"
            btnHref={CONFIG.linkedin}
            btnColor="var(--violet)"
            borderColor="rgba(167,139,250,0.2)"
            bgColor="rgba(167,139,250,0.04)"
          />
        </div>
      </div>
    </section>
  );
}

export default Resume;
