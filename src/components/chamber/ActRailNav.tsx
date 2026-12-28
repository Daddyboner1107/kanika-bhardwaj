"use client";

import { useEffect, useState } from "react";

const RAIL_ACTS = [
  { id: "act-1", num: "01", label: "FOLIO" },
  { id: "act-2", num: "02", label: "MANIFESTO" },
  { id: "act-3", num: "03", label: "DOSSIERS" },
  { id: "act-4", num: "04", label: "ARCHIVE" },
  { id: "act-5", num: "05", label: "INTAKE" },
];

export function ActRailNav() {
  const [activeId, setActiveId] = useState("act-1");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: "-40% 0px -45% 0px", threshold: 0.01 }
    );

    RAIL_ACTS.forEach((act) => {
      const el = document.getElementById(act.id);
      if (el) observer.observe(el);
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
      aria-label="Section rail"
      className="fixed right-4 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-end gap-3 xl:flex"
    >
      {RAIL_ACTS.map((act) => {
        const active = act.id === activeId;
        return (
          <button
            key={act.id}
            type="button"
            onClick={() => jumpTo(act.id)}
            className="group flex cursor-pointer items-center gap-2 text-right"
          >
            <span
              className={`docket-code text-[9px] transition-colors ${
                active
                  ? "text-brass"
                  : "text-brass/45 group-hover:text-brass/85"
              }`}
            >
              {act.num} · {act.label}
            </span>
            <span
              className={`block h-[1px] transition-all duration-300 ${
                active ? "w-5 bg-brass" : "w-2 bg-brass/35 group-hover:w-3.5"
              }`}
            />
          </button>
        );
      })}
    </aside>
  );
}
