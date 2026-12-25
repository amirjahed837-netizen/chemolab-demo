"use client";

import { useEffect } from "react";

/** Every element that behaves like moving liquid glass. */
export const LIQUID_SELECTOR = ".liquid, .glass-hover, .btn-primary, .btn-ghost, .tilt";

/**
 * One delegated, rAF-throttled listener that writes the pointer position
 * (--mx / --my, in px) onto the liquid-glass element under the cursor, so its
 * specular highlight and rim light follow the pointer. Touch taps set the
 * position too, so the :active glass lights up where the finger lands.
 */
export default function LiquidPointer() {
  useEffect(() => {
    let raf = 0;
    let last: PointerEvent | null = null;

    const paint = (e: PointerEvent) => {
      const target = (e.target as Element | null)?.closest?.(LIQUID_SELECTOR) as HTMLElement | null;
      if (!target) return;
      const r = target.getBoundingClientRect();
      target.style.setProperty("--mx", `${(e.clientX - r.left).toFixed(1)}px`);
      target.style.setProperty("--my", `${(e.clientY - r.top).toFixed(1)}px`);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      last = e;
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        if (last) paint(last);
      });
    };
    const onDown = (e: PointerEvent) => paint(e);

    document.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerdown", onDown, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerdown", onDown);
    };
  }, []);

  return null;
}
