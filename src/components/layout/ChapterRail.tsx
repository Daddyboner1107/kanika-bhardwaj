"use client";

import { useEffect, useState } from "react";
import { CHAMBER_CHAPTERS } from "@/data/navigation";

export function ChapterRail() {
  const [activeNum, setActiveNum] = useState("01");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const match = CHAMBER_CHAPTERS.find(
              (ch) => ch.id === entry.target.id
            );
            if (match) setActiveNum(match.num);
          }
        }
      },
      { rootMargin: "-38% 0px -48% 0px", threshold: 0.01 }
    );

    const observed = new Set<string>();
    CHAMBER_CHAPTERS.forEach((ch) => {
      if (!observed.has(ch.id)) {
        const el = document.getElementById(ch.id);
        if (el) {
          observer.observe(el);
          observed.add(ch.id);
        }
      }
    });

    return () => observer.disconnect();
  }, []);

  const jumpTo = (id: string) => {
    window.dispatchEvent(
      new CustomEvent("kb:scroll-to", { detail: { target: `#${id}` } })
    );
  };

  return (
    <aside
      aria-label="Chapter Navigation Rail"
      className="fixed right-3 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-end gap-2.5 xl:flex"
    >
      {CHAMBER_CHAPTERS.map((ch) => {
        const active = ch.num === activeNum;
        return (
          <button
            key={ch.num}
            type="button"
            onClick={() => jumpTo(ch.id)}
            aria-label={`Chapter ${ch.num}: ${ch.label}`}
            className="group flex cursor-pointer items-center gap-2 text-right"
          >
            <span className="docket-code max-w-0 overflow-hidden whitespace-nowrap text-[9px] text-brass opacity-0 transition-all duration-200 group-hover:max-w-[100px] group-hover:opacity-100">
              {ch.railLabel}
            </span>
            <span
              className={`docket-code text-[9px] transition-colors ${
                active
                  ? "text-brass"
                  : "text-brass/50 group-hover:text-brass"
              }`}
            >
              {ch.num}
            </span>
            <span
              className={`block h-[1px] transition-all duration-300 ${
                active ? "w-4 bg-brass" : "w-1.5 bg-brass/35 group-hover:w-3"
              }`}
            />
          </button>
        );
      })}
    </aside>
  );
}
