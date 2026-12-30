"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function AmbientOrbs() {
  const brassOrbRef = useRef<HTMLDivElement | null>(null);
  const indigoOrbRef = useRef<HTMLDivElement | null>(null);
  const cursorGlowRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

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

    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    let rafId = 0;
    let targetX = -400;
    let targetY = -400;
    let currX = -400;
    let currY = -400;

    const onMouseMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
    };

    const tick = () => {
      currX += (targetX - currX) * 0.14;
      currY += (targetY - currY) * 0.14;
      if (cursorGlowRef.current) {
        cursorGlowRef.current.style.transform = `translate3d(${currX - 170}px, ${currY - 170}px, 0)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    if (isFinePointer) {
      window.addEventListener("mousemove", onMouseMove, { passive: true });
      rafId = requestAnimationFrame(tick);
    }

    return () => {
      ctx.revert();
      if (isFinePointer) {
        window.removeEventListener("mousemove", onMouseMove);
        cancelAnimationFrame(rafId);
      }
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Liquid-Gold Ambient Cursor Glow (Desktop fine pointer, zero text overlay) */}
      <div
        ref={cursorGlowRef}
        className="hidden h-[340px] w-[340px] rounded-full mix-blend-screen md:block"
        style={{
          background:
            "radial-gradient(circle, rgba(194,161,98,0.16), rgba(194,161,98,0.04) 45%, transparent 68%)",
        }}
      />

      {/* Brass Ambient Radial Orb */}
      <div
        ref={brassOrbRef}
        className="absolute -left-24 top-16 h-[460px] w-[460px] rounded-full opacity-20 blur-[130px]"
        style={{
          background:
            "radial-gradient(circle, rgba(194,161,98,0.75) 0%, rgba(194,161,98,0) 70%)",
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
