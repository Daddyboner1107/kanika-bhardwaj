"use client";

import { useEffect } from "react";

let lockCount = 0;

/**
 * Coordinates body overflow locking and Lenis pause/resume across overlays.
 */
export function useScrollLock(active: boolean) {
  useEffect(() => {
    if (!active) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    lockCount += 1;

    if (lockCount === 1) {
      document.body.style.overflow = "hidden";
      window.dispatchEvent(
        new CustomEvent("kb:scroll-lock", { detail: { locked: true } })
      );
    }

    return () => {
      lockCount = Math.max(0, lockCount - 1);
      if (lockCount === 0) {
        document.body.style.overflow = "";
        window.dispatchEvent(
          new CustomEvent("kb:scroll-lock", { detail: { locked: false } })
        );
      }
      previouslyFocused?.focus?.();
    };
  }, [active]);
}
