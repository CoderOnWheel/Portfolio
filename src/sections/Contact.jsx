import { useState } from "react";
import SectionTitle from "../components/SectionTitle";
import useScrollReveal from "../hooks/useScrollReveal";
import CONFIG from "../data/config";

const inputStyle = {
  width: "100%",
  padding: "14px 16px",
  background: "rgba(255,255,255,0.04)",
  border: "1px solid rgba(255,255,255,0.1)",
  borderRadius: 8,
  color: "var(--text)",
  fontFamily: "var(--font-body)",
  fontSize: 15,
  outline: "none",
  boxSizing: "border-box",
  transition: "border-color 0.2s",
};

const labelStyle = {
  fontFamily: "var(--font-mono)",
  fontSize: 11,
  color: "rgba(255,255,255,0.4)",
  letterSpacing: 1,
  display: "block",
  marginBottom: 8,
};

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error
  const [ref, visible] = useScrollReveal();

  const handleChange = (key) => (e) =>
    setForm((prev) => ({ ...prev, [key]: e.target.value }));

  const handleFocus = (e) => (e.target.style.borderColor = "var(--cyan)");
  const handleBlur  = (e) => (e.target.style.borderColor = "rgba(255,255,255,0.1)");

  const handleSubmit = async () => {
    if (!form.name || !form.email || !form.message) {
      alert("Please fill in all fields.");
      return;
    }
    setStatus("sending");
    try {
      const params = new URLSearchParams({
        ...form,
        timestamp: new Date().toISOString(),
      });
      // no-cors because Google Apps Script returns CORS without auth
      await fetch(CONFIG.googleSheetWebAppUrl + "?" + params.toString(), {
        method: "GET",
        mode: "no-cors",
      });
      setStatus("sent");
      setForm({ name: "", email: "", message: "" });
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="Contact" style={{ padding: "100px 5vw" }}>
      <div style={{ maxWidth: 700, margin: "0 auto" }}>
        <SectionTitle>Get In Touch</SectionTitle>

        <p
          style={{
            fontFamily: "var(--font-body)",
            color: "var(--text-muted)",
            fontSize: 15,
            marginBottom: 40,
            lineHeight: 1.7,
          }}
        >
          Open to full-time Data / Backend Engineering roles. Drop a message and
          I'll get back to you within 24 hours.
        </p>

        {/* Form */}
        <div
          ref={ref}
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? "none" : "translateY(28px)",
            transition: "all 0.6s ease",
            display: "flex",
            flexDirection: "column",
            gap: 16,
          }}
        >
          {/* Name */}
          <div>
            <label style={labelStyle}>YOUR NAME</label>
            <input
              type="text"
              placeholder="John Doe"
              value={form.name}
              onChange={handleChange("name")}
              onFocus={handleFocus}
              onBlur={handleBlur}
              style={inputStyle}
            />
          </div>

          {/* Email */}
          <div>
            <label style={labelStyle}>EMAIL ADDRESS</label>
            <input
              type="email"
              placeholder="john@company.com"
              value={form.email}
              onChange={handleChange("email")}
              onFocus={handleFocus}
              onBlur={handleBlur}
              style={inputStyle}
            />
          </div>

          {/* Message */}
          <div>
            <label style={labelStyle}>MESSAGE</label>
            <textarea
              placeholder="Tell me about the role or project..."
              value={form.message}
              onChange={handleChange("message")}
              onFocus={handleFocus}
              onBlur={handleBlur}
              rows={5}
              style={{ ...inputStyle, resize: "vertical" }}
            />
          </div>

          {/* Submit */}
          <button
            onClick={handleSubmit}
            disabled={status === "sending"}
            style={{
              padding: "14px 32px",
              background: status === "sent" ? "var(--green)" : "var(--cyan)",
              border: "none",
              borderRadius: 8,
              color: "#050a14",
              fontFamily: "var(--font-mono)",
              fontSize: 13,
              fontWeight: 700,
              cursor: status === "sending" ? "not-allowed" : "pointer",
              letterSpacing: 1,
              transition: "all 0.3s",
              alignSelf: "flex-start",
            }}
          >
            {status === "sending"
              ? "SENDING..."
              : status === "sent"
              ? "✓ MESSAGE SENT!"
              : "SEND MESSAGE"}
          </button>

          {status === "sent" && (
            <p style={{ fontFamily: "var(--font-body)", color: "var(--green)", fontSize: 14 }}>
              Thanks! I'll get back to you shortly.
            </p>
          )}
          {status === "error" && (
            <p style={{ fontFamily: "var(--font-body)", color: "var(--red)", fontSize: 14 }}>
              Something went wrong. Email me directly at{" "}
              <a href={`mailto:${CONFIG.email}`} style={{ color: "var(--cyan)" }}>
                {CONFIG.email}
              </a>
            </p>
          )}
        </div>

        {/* Direct contact links */}
        <div
          style={{
            marginTop: 48,
            display: "flex",
            gap: 24,
            flexWrap: "wrap",
            paddingTop: 32,
            borderTop: "1px solid rgba(255,255,255,0.06)",
          }}
        >
          {[
            { icon: "✉", label: CONFIG.email,  href: `mailto:${CONFIG.email}` },
            { icon: "⌥", label: "GitHub",      href: CONFIG.github   },
            { icon: "💼", label: "LinkedIn",    href: CONFIG.linkedin },
          ].map(({ icon, label, href }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              onMouseEnter={(e) => (e.currentTarget.style.color = "var(--cyan)")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(255,255,255,0.45)")}
              style={{
                fontFamily: "var(--font-body)",
                color: "rgba(255,255,255,0.45)",
                fontSize: 14,
                textDecoration: "none",
                display: "flex",
                gap: 8,
                alignItems: "center",
                transition: "color 0.2s",
              }}
            >
              {icon} {label}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Contact;
