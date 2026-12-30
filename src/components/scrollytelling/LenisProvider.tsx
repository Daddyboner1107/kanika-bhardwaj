"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function LenisProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      ScrollTrigger.refresh();
      const handleReducedScrollTo = (e: Event) => {
        const custom = e as CustomEvent<{ target: string }>;
        if (custom.detail?.target) {
          const el = document.querySelector(custom.detail.target);
          el?.scrollIntoView({ behavior: "auto" });
        }
      };
      window.addEventListener("kb:scroll-to", handleReducedScrollTo);
      return () => {
        window.removeEventListener("kb:scroll-to", handleReducedScrollTo);
      };
    }

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.4,
    });

    lenis.on("scroll", ScrollTrigger.update);

    const tickerCallback = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tickerCallback);
    gsap.ticker.lagSmoothing(0);

    const handleScrollTo = (e: Event) => {
      const custom = e as CustomEvent<{ target: string }>;
      if (custom.detail?.target) {
        lenis.scrollTo(custom.detail.target, { duration: 1.25 });
      }
    };

    const handleScrollLock = (e: Event) => {
      const custom = e as CustomEvent<{ locked: boolean }>;
      if (custom.detail?.locked) {
        lenis.stop();
      } else {
        lenis.start();
      }
    };

    window.addEventListener("kb:scroll-to", handleScrollTo);
    window.addEventListener("kb:scroll-lock", handleScrollLock);

    return () => {
      window.removeEventListener("kb:scroll-to", handleScrollTo);
      window.removeEventListener("kb:scroll-lock", handleScrollLock);
      gsap.ticker.remove(tickerCallback);
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}
