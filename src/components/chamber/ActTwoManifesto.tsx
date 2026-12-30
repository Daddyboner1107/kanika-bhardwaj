"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const MANIFESTO_TEXT =
  "The courtroom is governed by procedure, precedent, and documentary precision. Yet for most citizens, the law is made to feel deliberately opaque. This chamber bridges both worlds—disciplined representation before the High Court of Delhi and Supreme Court of India, paired with accessible public legal literacy.";

const CREDENTIAL_STRIP = [
  {
    value: "Delhi High Court & Supreme Court Practice",
    label: "Appellate & Trial",
    pct: 100,
  },
  {
    value: "300K+ Legal Awareness Community",
    label: "@advocate.kanika",
    pct: 88,
  },
  {
    value: "DD National & Media Broadcasts",
    label: "Public Legal Literacy",
    pct: 92,
  },
];

export function ActTwoManifesto() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const wordRefs = useRef<HTMLSpanElement[]>([]);
  const ringRefs = useRef<SVGCircleElement[]>([]);

  const words = MANIFESTO_TEXT.split(" ");

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      gsap.set(wordRefs.current, { opacity: 1 });
      return;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 72%",
          end: "center center",
          scrub: 0.6,
        },
      });

      tl.fromTo(
        wordRefs.current,
        { opacity: 0.42 },
        { opacity: 1, stagger: 0.03, ease: "none" },
        0
      );

      ringRefs.current.forEach((circle, idx) => {
        if (!circle) return;
        const radius = 28;
        const circumference = 2 * Math.PI * radius;
        const targetPct = CREDENTIAL_STRIP[idx]?.pct ?? 90;
        const targetOffset = circumference * (1 - targetPct / 100);
        tl.fromTo(
          circle,
          { strokeDashoffset: circumference },
          { strokeDashoffset: targetOffset, ease: "power1.out" },
          0
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const radius = 28;
  const circumference = 2 * Math.PI * radius;

  return (
    <section
      id="act-2"
      ref={sectionRef}
      className="relative z-10 overflow-hidden border-b border-hairline-dark bg-obsidian px-4 py-20 text-[#F5F2EB] sm:px-8 lg:px-12 lg:py-28"
    >
      {/* Subtle Gold Texture Veil (/assets/gold-texture.webp) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <img
          src="/assets/gold-texture.webp"
          alt=""
          className="h-full w-full object-cover opacity-[0.09]"
        />
        <div className="absolute inset-0 bg-obsidian/75" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1440px]">
        <p className="docket-code mb-6 text-brass">
          ACT II // Counsel&apos;s Manifesto
        </p>

        <p className="max-w-5xl font-serif text-3xl font-normal leading-[1.22] tracking-[-0.025em] text-[#F5F2EB] sm:text-5xl lg:text-[46px]">
          {words.map((word, idx) => (
            <span
              key={`${word}-${idx}`}
              ref={(el) => {
                if (el) wordRefs.current[idx] = el;
              }}
              className="mr-[0.25em] inline-block opacity-[0.85]"
            >
              {word}
            </span>
          ))}
        </p>

        {/* 3-Part Credential Strip with Animated SVG Rings */}
        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-3">
          {CREDENTIAL_STRIP.map((item, idx) => (
            <div
              key={item.value}
              className="glass-dark flex items-center gap-4 p-5"
            >
              <div className="relative h-16 w-16 shrink-0">
                <svg className="h-full w-full -rotate-90" viewBox="0 0 72 72">
                  <circle
                    cx="36"
                    cy="36"
                    r={radius}
                    fill="none"
                    stroke="rgba(245,242,235,0.14)"
                    strokeWidth="2.5"
                  />
                  <circle
                    ref={(el) => {
                      if (el) ringRefs.current[idx] = el;
                    }}
                    cx="36"
                    cy="36"
                    r={radius}
                    fill="none"
                    stroke="#C2A162"
                    strokeWidth="2.5"
                    strokeDasharray={circumference}
                    strokeDashoffset={circumference * (1 - item.pct / 100)}
                    strokeLinecap="round"
                  />
                </svg>
                <span className="docket-code absolute inset-0 flex items-center justify-center text-[9px] text-brass">
                  0{idx + 1}
                </span>
              </div>

              <div>
                <p className="font-serif text-xl font-medium leading-snug text-[#F5F2EB] sm:text-2xl">
                  {item.value}
                </p>
                <p className="docket-code mt-1 text-[10px] text-brass">
                  {item.label}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
