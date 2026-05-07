import useScrollReveal from "../hooks/useScrollReveal";

/**
 * SectionTitle
 * Animated heading with a gradient underline bar.
 * Fades + slides up when it enters the viewport.
 */
function SectionTitle({ children }) {
  const [ref, visible] = useScrollReveal();

  return (
    <div
      ref={ref}
      style={{
        marginBottom: 56,
        opacity: visible ? 1 : 0,
        transform: visible ? "none" : "translateY(24px)",
        transition: "all 0.6s ease",
      }}
    >
      <h2
        style={{
          fontFamily: "var(--font-mono)",
          fontSize: "clamp(22px, 4vw, 36px)",
          color: "var(--text)",
          margin: 0,
          letterSpacing: -1,
        }}
      >
        {children}
      </h2>
      <div
        style={{
          marginTop: 12,
          width: 48,
          height: 2,
          background: "linear-gradient(90deg, var(--cyan), var(--violet))",
        }}
      />
    </div>
  );
}

export default SectionTitle;
