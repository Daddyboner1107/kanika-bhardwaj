"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const ACTS = [
  { id: "act-1", num: "01", label: "Folio" },
  { id: "act-2", num: "02", label: "Manifesto" },
  { id: "act-3", num: "03", label: "Dossiers" },
  { id: "act-4", num: "04", label: "Archive" },
  { id: "act-5", num: "05", label: "Brief" },
];

export function TopProgressNav() {
  const [activeAct, setActiveAct] = useState("01");
  const [scrollPct, setScrollPct] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const pct =
        docHeight > 0
          ? Math.min(100, Math.max(0, Math.round((window.scrollY / docHeight) * 100)))
          : 0;
      setScrollPct(pct);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const found = ACTS.find((a) => a.id === entry.target.id);
            if (found) setActiveAct(found.num);
          }
        }
      },
      { rootMargin: "-40% 0px -45% 0px", threshold: 0.01 }
    );

    ACTS.forEach((act) => {
      const el = document.getElementById(act.id);
      if (el) observer.observe(el);
    });

    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  const scrollTo = (target: string) => {
    window.dispatchEvent(
      new CustomEvent("kb:scroll-to", { detail: { target } })
    );
  };

  return (
    <header className="fixed left-0 right-0 top-0 z-40 glass-dark border-x-0 border-t-0">
      <div className="h-[2px] w-full bg-hairline-dark">
        <div
          className="h-full bg-brass transition-[width] duration-75"
          style={{ width: `${scrollPct}%` }}
        />
      </div>

      <div className="mx-auto flex h-12 max-w-[1440px] items-center justify-between px-4 sm:px-8 lg:px-12">
        <Link href="/" className="flex items-center gap-3">
          <span className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-brass/70 font-serif text-[11px] italic text-brass">
            KB
          </span>
          <span className="docket-code text-[10px] tracking-[0.18em] text-[#F5F2EB] sm:text-[11px]">
            KANIKA BHARDWAJ <span className="text-brass">/</span>{" "}
            <span className="hidden text-[#F5F2EB]/70 sm:inline">CHAMBER</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-5 md:flex">
          {ACTS.map((act) => {
            const isActive = activeAct === act.num;
            return (
              <button
                key={act.id}
                type="button"
                onClick={() => scrollTo(`#${act.id}`)}
                className={`docket-code cursor-pointer text-[10px] transition-colors ${
                  isActive
                    ? "text-brass underline decoration-brass underline-offset-4"
                    : "text-[#F5F2EB]/60 hover:text-[#F5F2EB]"
                }`}
              >
                {act.num}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-4">
          <span className="docket-code hidden text-[10px] text-brass/80 lg:inline">
            {String(scrollPct).padStart(2, "0")}%
          </span>
          <Link
            href="/admin"
            className="docket-code hidden text-[10px] text-[#F5F2EB]/65 transition-colors hover:text-brass sm:inline"
          >
            CRM
          </Link>
          <button
            type="button"
            onClick={() => scrollTo("#act-5")}
            className="docket-code cursor-pointer border border-brass/70 bg-brass/15 px-3.5 py-1.5 text-[10px] text-brass transition-colors hover:bg-brass hover:text-obsidian"
          >
            Request Brief
          </button>
        </div>
      </div>
    </header>
  );
}
