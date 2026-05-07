/**
 * ScrollBtn
 * A floating button to navigate up or down by one section.
 * direction: "up" | "down"
 */
function ScrollBtn({ direction, onClick }) {
  const isDown = direction === "down";

  return (
    <button
      onClick={onClick}
      title={isDown ? "Next section" : "Previous section"}
      onMouseEnter={(e) =>
        (e.currentTarget.style.background = "rgba(0,212,255,0.25)")
      }
      onMouseLeave={(e) =>
        (e.currentTarget.style.background = "rgba(0,212,255,0.12)")
      }
      style={{
        position: "fixed",
        right: 28,
        [isDown ? "top" : "bottom"]: isDown ? 88 : 28,
        zIndex: 90,
        width: 44,
        height: 44,
        borderRadius: "50%",
        background: "rgba(0,212,255,0.12)",
        border: "1px solid rgba(0,212,255,0.35)",
        color: "var(--cyan)",
        cursor: "pointer",
        fontSize: 18,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        transition: "all 0.25s",
        backdropFilter: "blur(8px)",
      }}
    >
      {isDown ? "↓" : "↑"}
    </button>
  );
}

export default ScrollBtn;
