"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { SITUATION_STAGES } from "@/data/stages";
import { DocketLabel } from "@/components/ui/DocketLabel";
import { EditorialButton } from "@/components/ui/EditorialButton";

interface StageSelectorProps {
  onSelectStage: (matterTitle: string, summary: string) => void;
}

export function StageSelector({ onSelectStage }: StageSelectorProps) {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const prefersReduced = useReducedMotion();
  const activeStage = SITUATION_STAGES[selectedIdx];

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <DocketLabel tone="brass-muted">
            Interactive Triage · Select Your Stage
          </DocketLabel>
          <h3 className="mt-2 font-serif text-3xl font-normal text-[#121316] sm:text-4xl">
            Where do you <span className="italic text-brass-muted">stand?</span>
          </h3>
        </div>
        <DocketLabel tone="dark-muted" className="text-[10px]">
          FOR ROUTING ONLY · NOT A LEGAL ASSESSMENT
        </DocketLabel>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {SITUATION_STAGES.map((stage, idx) => {
          const selected = idx === selectedIdx;
          return (
            <button
              key={stage.step}
              type="button"
              aria-pressed={selected}
              onClick={() => setSelectedIdx(idx)}
              className={`flex cursor-pointer flex-col justify-between border p-5 text-left transition-colors ${
                selected
                  ? "border-[#121316] bg-[#121316] text-[#F5F2EB]"
                  : "border-hairline bg-[#E8E3D6]/55 text-[#121316] hover:border-[#121316]"
              }`}
            >
              <div>
                <span
                  className={`docket-code text-[10px] ${
                    selected ? "text-brass" : "text-brass-muted"
                  }`}
                >
                  Stage {stage.step}
                </span>
                <p className="mt-2 font-serif text-2xl font-medium leading-snug">
                  {stage.title}
                </p>
                <p
                  className={`mt-1.5 text-xs leading-relaxed ${
                    selected ? "text-[#F5F2EB]/75" : "text-[#52545C]"
                  }`}
                >
                  {stage.subtitle}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      <div className="mt-5 border border-hairline bg-[#E8E3D6]/65 p-6 sm:p-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeStage.step}
            initial={prefersReduced ? false : { opacity: 0.85, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? undefined : { opacity: 0.85, y: -6 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center"
          >
            <div className="flex-1">
              <DocketLabel tone="brass-muted" className="text-[10px]">
                General Procedural Notes · {activeStage.title}
              </DocketLabel>
              <ol className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
                {activeStage.nextSteps.map((stepText, i) => (
                  <li
                    key={i}
                    className="border-l border-brass pl-3.5 text-xs leading-relaxed text-[#121316] sm:text-sm"
                  >
                    <span className="docket-code mb-1 block text-[9px] text-brass-muted">
                      Step 0{i + 1}
                    </span>
                    {stepText}
                  </li>
                ))}
              </ol>
            </div>

            <div className="shrink-0">
              <EditorialButton
                variant="primary-light"
                onClick={() =>
                  onSelectStage(
                    activeStage.matterTitle,
                    `Stage: ${activeStage.title} (${activeStage.subtitle}). `
                  )
                }
              >
                <span>Start a Brief on This Stage</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
              </EditorialButton>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
