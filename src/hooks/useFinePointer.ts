import { useEffect, useState } from "react";

/**
 * True only for a mouse-like pointer (can hover) and when the visitor has NOT asked for reduced motion.
 * Cursor-driven effects (tilt, magnetic buttons, parallax) check this so phones and tablets stay simple and fast.
 */
export const useFinePointer = () => {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const pointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setEnabled(pointer.matches && !reduced.matches);
    update();
    pointer.addEventListener("change", update);
    reduced.addEventListener("change", update);
    return () => {
      pointer.removeEventListener("change", update);
      reduced.removeEventListener("change", update);
    };
  }, []);

  return enabled;
};
