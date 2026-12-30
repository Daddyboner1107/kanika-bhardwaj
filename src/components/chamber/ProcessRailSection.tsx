"use client";

import { PROCESS_RAIL_STEPS } from "@/data/chamberData";

export function ProcessRailSection() {
  return (
    <section
      aria-label="How Counsel Works"
      className="relative z-10 border-b border-hairline bg-[#F4F1EA] px-4 py-16 text-[#121316] sm:px-8 lg:px-12"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="mb-8 flex flex-col justify-between gap-4 border-b border-hairline pb-5 sm:flex-row sm:items-end">
          <div>
            <p className="docket-code text-brass-muted">
              Natixial Workflow // How Counsel Works
            </p>
            <h2 className="mt-2 font-serif text-3xl font-normal tracking-[-0.03em] text-[#121316] sm:text-4xl">
              Six Stages, <span className="italic text-brass-muted">First Call</span> to Closure
            </h2>
          </div>
          <span className="docket-code text-[10px] text-[#52545C]">
            01 – 06 CHAMBER PROCESS RAIL →
          </span>
        </div>

        {/* Horizontal Scrollable 01-06 Strip */}
        <div className="flex gap-4 overflow-x-auto pb-4">
          {PROCESS_RAIL_STEPS.map((item) => (
            <article
              key={item.step}
              className="glass-light flex min-w-[260px] flex-1 flex-col justify-between p-6 transition-colors hover:border-[#121316]"
            >
              <div>
                <span className="font-serif text-3xl italic text-brass-muted">
                  {item.step}
                </span>
                <h3 className="mt-3 font-serif text-2xl font-normal text-[#121316]">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#52545C] sm:text-sm">
                  {item.detail}
                </p>
              </div>
              <div className="mt-5 border-t border-hairline pt-3">
                <span className="docket-code text-[9px] text-brass-muted">
                  STAGE {item.step} / 06
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
