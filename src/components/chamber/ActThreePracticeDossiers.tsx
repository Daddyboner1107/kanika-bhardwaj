"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, BookOpen, Check, Landmark, X } from "lucide-react";
import { PRACTICE_AREAS, type PracticeArea } from "@/data/chamberData";
import { EditorialImage } from "@/components/chamber/EditorialImage";

gsap.registerPlugin(ScrollTrigger);

interface ActThreePracticeDossiersProps {
  onSelectMatter: (matterTitle: string, subTopic?: string) => void;
}

export function ActThreePracticeDossiers({
  onSelectMatter,
}: ActThreePracticeDossiersProps) {
  const triggerRef = useRef<HTMLElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [selectedArea, setSelectedArea] = useState<PracticeArea | null>(null);
  const [activeSteps, setActiveSteps] = useState<Record<string, number>>({});
  const [selectedSubMatters, setSelectedSubMatters] = useState<
    Record<string, string>
  >({});
  const [trackProgress, setTrackProgress] = useState(0);

  useEffect(() => {
    if (!selectedArea) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedArea(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedArea]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const mm = gsap.matchMedia();
    mm.add("(min-width: 768px)", () => {
      const track = trackRef.current;
      if (!track) return;

      gsap.to(track, {
        x: () => -(track.scrollWidth - window.innerWidth),
        ease: "none",
        scrollTrigger: {
          trigger: triggerRef.current,
          start: "top top",
          end: () => `+=${Math.max(track.scrollWidth - window.innerWidth, 1200)}`,
          pin: true,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => setTrackProgress(self.progress),
        },
      });
    });

    return () => mm.revert();
  }, []);

  const handleOpenIntakeForMatter = (title: string, subTopic?: string) => {
    setSelectedArea(null);
    onSelectMatter(title, subTopic);
    window.dispatchEvent(
      new CustomEvent("kb:scroll-to", { detail: { target: "#act-5" } })
    );
  };

  const activeDossierNum = Math.min(
    PRACTICE_AREAS.length,
    Math.floor(trackProgress * PRACTICE_AREAS.length) + 1
  );

  return (
    <section
      id="act-3"
      ref={triggerRef}
      className="relative z-10 overflow-hidden border-b border-hairline-dark bg-obsidian text-[#F5F2EB]"
    >
      {/* Horizontal Scrub Track (74vw glass panels + end-spacer) */}
      <div
        ref={trackRef}
        className="flex flex-col gap-6 px-4 py-12 md:h-screen md:w-max md:flex-row md:items-center md:gap-8 md:px-12 md:py-0"
      >
        {PRACTICE_AREAS.map((area) => {
          const activeStepIdx = activeSteps[area.id] ?? 0;
          const activeProc =
            area.procedureSteps[activeStepIdx] ?? area.procedureSteps[0];
          const chosenSub = selectedSubMatters[area.id];

          return (
            <article
              key={area.id}
              className="glass-dark relative flex w-full flex-col justify-between overflow-hidden p-6 md:h-[78vh] md:w-[74vw] md:shrink-0 md:p-10 lg:p-12"
            >
              {/* Background Architectural / Legal Image */}
              <div className="pointer-events-none absolute inset-0 -z-10">
                <EditorialImage
                  localSrc={area.localImage}
                  fallbackSrc={area.fallbackImage}
                  alt={area.title}
                  className="h-full w-full object-cover opacity-18 grayscale contrast-125"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-obsidian/95 via-obsidian/90 to-obsidian/72" />
              </div>

              {/* Watermark Roman Numeral */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-6 top-8 select-none font-serif text-[20vw] font-light italic leading-none text-brass/[0.12] md:right-10 md:text-[13vw]"
              >
                {area.roman}
              </span>

              {/* Top Docket Bar */}
              <div className="flex items-center justify-between border-b border-hairline-dark pb-4">
                <span className="docket-code text-brass">
                  ACT III // DOCKET {area.index} · {area.roman}
                </span>
                <span className="docket-code hidden text-[10px] text-[#F5F2EB]/60 sm:inline">
                  {area.forums[0].split("(")[0].trim()}
                </span>
              </div>

              {/* Matter Title, Statutory Tags & Interactive 4-Step Workflow Selector */}
              <div className="my-auto py-4">
                <h2 className="font-serif text-3xl font-normal leading-[1.02] tracking-[-0.03em] text-[#F5F2EB] sm:text-5xl lg:text-[50px]">
                  {area.title}
                </h2>
                <p className="mt-2 font-serif text-lg italic text-brass">
                  &ldquo;{area.aphorism}&rdquo;
                </p>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#F5F2EB]/75">
                  {area.tagline}
                </p>

                {/* Selectable Statutory Tags */}
                <div className="mt-4 flex flex-wrap gap-2">
                  {area.keyMatters.map((matter) => {
                    const isPicked = chosenSub === matter;
                    return (
                      <button
                        key={matter}
                        type="button"
                        onClick={() =>
                          setSelectedSubMatters((prev) => ({
                            ...prev,
                            [area.id]: isPicked ? "" : matter,
                          }))
                        }
                        className={`inline-flex cursor-pointer items-center gap-1.5 border px-3 py-1.5 text-xs transition-colors ${
                          isPicked
                            ? "border-brass bg-brass/25 text-[#F5F2EB]"
                            : "border-hairline-dark bg-obsidian/65 text-[#F5F2EB]/85 hover:border-brass/60"
                        }`}
                      >
                        {isPicked && <Check className="h-3 w-3 text-brass" />}
                        <span>{matter}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Interactive 4-Step Procedure Selector (Notice -> Filing -> Hearing -> Resolution) */}
                <div className="mt-5 border border-hairline-dark bg-obsidian/70 p-4 sm:p-5">
                  <div className="flex items-center justify-between">
                    <span className="docket-code text-[10px] text-brass">
                      Procedure &amp; Timeline Visualizer
                    </span>
                    <span className="docket-code text-[10px] text-[#F5F2EB]/55">
                      STAGE {activeProc.step} / 04
                    </span>
                  </div>

                  <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                    {area.procedureSteps.map((proc, sIdx) => {
                      const isCurrent = sIdx === activeStepIdx;
                      return (
                        <button
                          key={proc.step}
                          type="button"
                          onClick={() =>
                            setActiveSteps((prev) => ({
                              ...prev,
                              [area.id]: sIdx,
                            }))
                          }
                          className={`cursor-pointer border px-3.5 py-2.5 text-left transition-colors ${
                            isCurrent
                              ? "border-brass bg-brass/20 text-[#F5F2EB]"
                              : "border-hairline-dark bg-transparent text-[#F5F2EB]/65 hover:border-brass/50 hover:text-[#F5F2EB]"
                          }`}
                        >
                          <span className="docket-code block text-[9px] text-brass">
                            {proc.step}
                          </span>
                          <span className="mt-0.5 block text-xs font-medium">
                            {proc.label}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  <p className="mt-3 border-l-2 border-brass pl-3.5 text-xs leading-relaxed text-[#F5F2EB]/85 sm:text-sm">
                    {activeProc.detail}
                  </p>
                </div>
              </div>

              {/* Bottom Actions */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-hairline-dark pt-4">
                <button
                  type="button"
                  onClick={() =>
                    handleOpenIntakeForMatter(area.title, chosenSub || undefined)
                  }
                  className="docket-code inline-flex cursor-pointer items-center gap-2.5 bg-brass px-5 py-3 text-obsidian transition-colors hover:bg-[#F5F2EB]"
                >
                  <span className="max-w-[260px] truncate">
                    {chosenSub
                      ? `Request Brief: ${chosenSub}`
                      : "Request Case Brief"}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5 shrink-0" />
                </button>

                <button
                  type="button"
                  onClick={() => setSelectedArea(area)}
                  className="docket-code inline-flex cursor-pointer items-center gap-2 border border-brass/60 px-5 py-3 text-brass transition-colors hover:bg-brass/15"
                >
                  <span>Open Case Brief</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </article>
          );
        })}

        {/* Crisp End-Spacer so Panel 04 clears cleanly into Act IV */}
        <div className="hidden md:block md:w-[14vw] md:shrink-0" />
      </div>

      {/* Live Track Progress Indicator (Desktop) */}
      <div className="pointer-events-none absolute bottom-5 left-12 right-12 hidden items-center justify-between md:flex">
        <span className="docket-code text-[10px] text-brass">
          DOSSIER 0{activeDossierNum} / 0{PRACTICE_AREAS.length}
        </span>
        <div className="mx-6 h-[1px] flex-1 bg-hairline-dark">
          <div
            className="h-full bg-brass transition-[width] duration-75"
            style={{ width: `${Math.max(8, trackProgress * 100)}%` }}
          />
        </div>
        <span className="docket-code text-[10px] text-[#F5F2EB]/55">
          SCROLL TO GLIDE
        </span>
      </div>

      {/* High-Contrast Right-Side Detail Drawer */}
      <AnimatePresence>
        {selectedArea && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedArea(null)}
            className="fixed inset-0 z-[75] flex justify-end bg-[rgba(8,9,11,0.78)] backdrop-blur-xl"
          >
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="flex h-full w-full max-w-xl flex-col justify-between overflow-y-auto border-l border-brass/35 bg-[#F4F1EA] p-7 text-[#121316] shadow-2xl sm:p-10"
            >
              <div>
                <div className="flex items-center justify-between border-b border-hairline pb-5">
                  <span className="docket-code text-brass-muted">
                    DOCKET {selectedArea.index} · {selectedArea.roman}
                  </span>
                  <button
                    type="button"
                    aria-label="Close brief"
                    onClick={() => setSelectedArea(null)}
                    className="inline-flex h-9 w-9 cursor-pointer items-center justify-center border border-hairline text-[#121316] hover:border-[#121316]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <h3 className="mt-7 font-serif text-4xl font-normal tracking-[-0.03em] text-[#121316]">
                  {selectedArea.title}
                </h3>

                <p className="mt-4 text-sm leading-relaxed text-[#52545C]">
                  {selectedArea.overview}
                </p>

                <div className="mt-6 border border-hairline bg-[#E8E3D6]/70 p-5">
                  <div className="docket-code flex items-center gap-2 text-brass-muted">
                    <Landmark className="h-3.5 w-3.5" />
                    <span>Forums &amp; Courts</span>
                  </div>
                  <ul className="mt-3 space-y-1.5 text-sm text-[#121316]">
                    {selectedArea.forums.map((forum) => (
                      <li key={forum}>— {forum}</li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6">
                  <div className="docket-code flex items-center gap-2 text-[#121316]">
                    <BookOpen className="h-3.5 w-3.5 text-brass-muted" />
                    <span>Statutory Scope</span>
                  </div>
                  <ul className="mt-3 space-y-2">
                    {selectedArea.keyMatters.map((matter) => (
                      <li
                        key={matter}
                        className="flex items-start gap-3 border-b border-hairline pb-2 text-sm text-[#121316]"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-brass" />
                        <span>{matter}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-8 border-t border-hairline pt-6">
                <button
                  type="button"
                  onClick={() => handleOpenIntakeForMatter(selectedArea.title)}
                  className="docket-code flex w-full cursor-pointer items-center justify-center gap-3 bg-obsidian px-6 py-4 text-[#F5F2EB] transition-colors hover:bg-brass hover:text-obsidian"
                >
                  <span>Request Brief for {selectedArea.shortTitle}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
