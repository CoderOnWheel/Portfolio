import { useState, useEffect, useRef } from "react";

/**
 * useScrollReveal
 * Fires once when the element enters the viewport.
 * Returns [ref, isVisible] — attach ref to the element you want to animate.
 *
 * @param {number} threshold  0–1, how much of the element must be visible (default 0.15)
 */
function useScrollReveal(threshold = 0.15) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect(); // only fire once
        }
      },
      { threshold }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [threshold]);

  return [ref, visible];
}

export default useScrollReveal;
