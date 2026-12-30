"use client";

import { PROCESS_RAIL_STEPS } from "@/data/stages";
import { DocketLabel } from "@/components/ui/DocketLabel";
import { HairlineDivider } from "@/components/ui/HairlineDivider";
import { StageSelector } from "@/components/interactions/StageSelector";
import { EditorialReveal } from "@/components/motion/EditorialReveal";

interface LegalDocketProps {
  onSelectStage: (matterTitle: string, summary: string) => void;
}

export function LegalDocket({ onSelectStage }: LegalDocketProps) {
  return (
    <section
      id="docket"
      className="relative z-10 border-b border-hairline bg-[#F4F1EA] px-4 py-20 text-[#121316] sm:px-8 lg:px-12 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="mb-12 flex flex-col justify-between gap-4 border-b border-hairline pb-7 md:flex-row md:items-end">
          <div>
            <DocketLabel tone="brass-muted">
              05 // INTERACTIVE LEGAL DOCKET
            </DocketLabel>
            <h2 className="mt-3 font-serif text-4xl font-normal tracking-[-0.03em] text-[#121316] sm:text-5xl">
              Procedural Triage &amp;{" "}
              <span className="italic text-brass-muted">Workflow</span>
            </h2>
          </div>
          <DocketLabel tone="dark-muted" className="text-[10px]">
            ILLUSTRATIVE CHAMBER WORKFLOW · BCI RULE 36 COMPLIANT
          </DocketLabel>
        </div>

        <StageSelector onSelectStage={onSelectStage} />

        <HairlineDivider tone="light" className="my-14" />

        {/* 01-06 Numbered Procedural Timeline */}
        <div>
          <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
            <div>
              <DocketLabel tone="brass-muted">
                How Counsel Works · 01–06
              </DocketLabel>
              <h3 className="mt-2 font-serif text-3xl font-normal text-[#121316] sm:text-4xl">
                First Call to <span className="italic text-brass-muted">Closure</span>
              </h3>
            </div>
            <DocketLabel tone="dark-muted" className="text-[10px]">
              SIX PROCEDURAL STAGES
            </DocketLabel>
          </div>

          <EditorialReveal tier="subtle" className="grid grid-cols-1 gap-px border border-hairline bg-hairline sm:grid-cols-2 lg:grid-cols-3">
            {PROCESS_RAIL_STEPS.map((item) => (
              <article
                key={item.step}
                className="flex flex-col justify-between bg-[#F4F1EA] p-6 transition-colors hover:bg-[#E8E3D6]/70 sm:p-8"
              >
                <div>
                  <span className="font-serif text-3xl italic text-brass-muted">
                    {item.step}
                  </span>
                  <h4 className="mt-3 font-serif text-2xl font-normal text-[#121316]">
                    {item.title}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-[#52545C]">
                    {item.detail}
                  </p>
                </div>
                <div className="mt-6 border-t border-hairline pt-3">
                  <DocketLabel tone="brass-muted" className="text-[9px]">
                    STAGE {item.step} / 06
                  </DocketLabel>
                </div>
              </article>
            ))}
          </EditorialReveal>
        </div>
      </div>
    </section>
  );
}
