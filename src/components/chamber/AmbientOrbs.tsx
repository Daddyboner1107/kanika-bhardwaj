"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function AmbientOrbs() {
  const brassOrbRef = useRef<HTMLDivElement | null>(null);
  const indigoOrbRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      if (brassOrbRef.current) {
        gsap.to(brassOrbRef.current, {
          yPercent: 28,
          xPercent: -12,
          ease: "none",
          scrollTrigger: {
            trigger: document.documentElement,
            start: "top top",
            end: "bottom bottom",
            scrub: 1.5,
          },
        });
      }

      if (indigoOrbRef.current) {
        gsap.to(indigoOrbRef.current, {
          yPercent: -24,
          xPercent: 14,
          ease: "none",
          scrollTrigger: {
            trigger: document.documentElement,
            start: "top top",
            end: "bottom bottom",
            scrub: 1.5,
          },
        });
      }
    });

    return () => ctx.revert();
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Brass Ambient Radial Orb */}
      <div
        ref={brassOrbRef}
        className="absolute -left-24 top-16 h-[460px] w-[460px] rounded-full opacity-20 blur-[130px]"
        style={{
          background:
            "radial-gradient(circle, rgba(197,165,106,0.75) 0%, rgba(197,165,106,0) 70%)",
        }}
      />

      {/* Deep Indigo Ambient Radial Orb */}
      <div
        ref={indigoOrbRef}
        className="absolute -right-24 bottom-12 h-[520px] w-[520px] rounded-full opacity-25 blur-[140px]"
        style={{
          background:
            "radial-gradient(circle, rgba(55,65,120,0.75) 0%, rgba(11,11,13,0) 72%)",
        }}
      />
    </div>
  );
}
