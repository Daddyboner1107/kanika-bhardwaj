"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface ChamberSealProps {
  className?: string;
  tone?: "dark" | "light";
  scrubRotate?: boolean;
}

export function ChamberSeal({
  className = "",
  tone = "light",
  scrubRotate = true,
}: ChamberSealProps) {
  const ringRef = useRef<SVGSVGElement | null>(null);

  useEffect(() => {
    if (!scrubRotate || !ringRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.to(ringRef.current, {
        rotation: 180,
        ease: "none",
        scrollTrigger: {
          trigger: document.documentElement,
          start: "top top",
          end: "bottom bottom",
          scrub: 1.2,
        },
      });
    });

    return () => ctx.revert();
  }, [scrubRotate]);

  const strokeColor = tone === "dark" ? "#121316" : "#F5F2EB";
  const accentColor = "#C2A162";

  return (
    <div
      aria-hidden="true"
      className={`relative inline-flex h-20 w-20 items-center justify-center select-none ${className}`}
    >
      <svg
        ref={ringRef}
        viewBox="0 0 120 120"
        className="h-full w-full"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <path
            id="kb-ui-seal-ring"
            d="M 60, 60 m -44, 0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0"
          />
        </defs>
        <circle
          cx="60"
          cy="60"
          r="56"
          fill="none"
          stroke={accentColor}
          strokeWidth="0.9"
          strokeOpacity="0.7"
        />
        <circle
          cx="60"
          cy="60"
          r="34"
          fill="none"
          stroke={strokeColor}
          strokeWidth="0.6"
          strokeOpacity="0.28"
        />
        <text
          fill={strokeColor}
          fillOpacity="0.75"
          fontSize="7.4"
          fontFamily="var(--font-plex-mono), monospace"
          letterSpacing="2.4"
        >
          <textPath href="#kb-ui-seal-ring" startOffset="0%">
            CHAMBER SEAL • NEW DELHI • HIGH COURT •
          </textPath>
        </text>
      </svg>
      <span
        className={`absolute font-serif text-xl italic tracking-tight ${
          tone === "dark" ? "text-[#121316]" : "text-[#F5F2EB]"
        }`}
      >
        KB
      </span>
    </div>
  );
}
