"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const MARQUEE_TEXT =
  "Matrimonial & Family / Criminal Defence & Bail / BNSS & NI Act / Civil & Property Disputes / High Court Writs / Legal Notices / Creator & Brand Contracts / ";

export function VelocityMarquee() {
  const trackRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const track = trackRef.current;
    if (!track) return;

    let mx = 0;
    let vel = 1.0;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        onUpdate: (self) => {
          vel = 1.0 + Math.min(7, Math.abs(self.getVelocity()) / 240);
        },
      });
    });

    const tick = () => {
      mx -= vel;
      const half = track.scrollWidth / 2;
      if (half > 0 && mx <= -half) {
        mx += half;
      }
      track.style.transform = `translate3d(${mx}px, 0, 0)`;
      vel += (1.0 - vel) * 0.04;
    };

    gsap.ticker.add(tick);

    return () => {
      gsap.ticker.remove(tick);
      ctx.revert();
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="relative z-10 overflow-hidden border-y border-hairline-dark bg-obsidian-soft py-3.5 text-[#F5F2EB]"
    >
      <div
        ref={trackRef}
        className="flex w-max whitespace-nowrap font-serif text-xl italic tracking-tight text-brass sm:text-2xl"
      >
        <span className="pr-4">{MARQUEE_TEXT}</span>
        <span className="pr-4">{MARQUEE_TEXT}</span>
      </div>
    </div>
  );
}
