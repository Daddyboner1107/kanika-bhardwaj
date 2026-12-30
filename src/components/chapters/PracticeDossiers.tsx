"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, Check } from "lucide-react";
import { PRACTICE_AREAS, type PracticeArea } from "@/data/practice";
import { EditorialImage } from "@/components/ui/EditorialImage";
import { DocketLabel } from "@/components/ui/DocketLabel";
import { EditorialButton } from "@/components/ui/EditorialButton";
import { CaseBriefDrawer } from "@/components/interactions/CaseBriefDrawer";

gsap.registerPlugin(ScrollTrigger);

interface PracticeDossiersProps {
  onSelectMatter: (matterTitle: string, subTopic?: string) => void;
}

export function PracticeDossiers({ onSelectMatter }: PracticeDossiersProps) {
  const triggerRef = useRef<HTMLElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [selectedArea, setSelectedArea] = useState<PracticeArea | null>(null);
  const [activeSteps, setActiveSteps] = useState<Record<string, number>>({});
  const [selectedSubMatters, setSelectedSubMatters] = useState<
    Record<string, string>
  >({});
  const [trackProgress, setTrackProgress] = useState(0);

  useEffect(() => {
    const track = trackRef.current;
    const trigger = triggerRef.current;
    if (!track || !trigger) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 768px)", () => {
      const getDistance = () =>
        Math.max(0, track.scrollWidth - window.innerWidth);

      const tween = gsap.to(track, {
        x: () => -getDistance(),
        ease: "none",
        scrollTrigger: {
          trigger,
          start: "top top",
          end: () => `+=${Math.max(getDistance(), 900)}`,
          pin: true,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => setTrackProgress(self.progress),
        },
      });

      return () => {
        tween.scrollTrigger?.kill();
        tween.kill();
        gsap.set(track, { clearProps: "transform" });
        setTrackProgress(0);
      };
    });

    // Cleanly reset transform on mobile and refresh ScrollTrigger on viewport resize
    mm.add("(max-width: 767px)", () => {
      gsap.set(track, { clearProps: "transform" });
      setTrackProgress(0);
    });

    let resizeTimer: ReturnType<typeof setTimeout> | undefined;
    const handleResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        ScrollTrigger.refresh();
      }, 150);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      clearTimeout(resizeTimer);
      window.removeEventListener("resize", handleResize);
      mm.revert();
    };
  }, []);

  const handleRequestFromDrawer = (matterTitle: string) => {
    setSelectedArea(null);
    onSelectMatter(matterTitle);
  };

  const activeDossierNum = Math.min(
    PRACTICE_AREAS.length,
    Math.floor(trackProgress * PRACTICE_AREAS.length) + 1
  );

  return (
    <section
      id="practice"
      ref={triggerRef}
      className="relative z-10 w-full max-w-[100vw] overflow-hidden border-b border-hairline-dark bg-obsidian text-[#F5F2EB]"
    >
      {/* Horizontal Scrub Rail (Desktop) / Vertical Stack (Mobile) */}
      <div
        ref={trackRef}
        className="flex flex-col gap-6 px-4 py-16 md:h-screen md:w-max md:flex-row md:items-center md:gap-8 md:px-12 md:py-0"
      >
        {PRACTICE_AREAS.map((area) => {
          const activeStepIdx = activeSteps[area.id] ?? 0;
          const activeProc =
            area.procedureSteps[activeStepIdx] ?? area.procedureSteps[0];
          const chosenSub = selectedSubMatters[area.id];

          return (
            <article
              key={area.id}
              onMouseMove={(e) => {
                if (typeof window === "undefined" || !window.matchMedia("(pointer: fine)").matches || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
                const rect = e.currentTarget.getBoundingClientRect();
                const rx = ((e.clientY - rect.top) / rect.height - 0.5) * -2.2;
                const ry = ((e.clientX - rect.left) / rect.width - 0.5) * 2.2;
                e.currentTarget.style.transform = `perspective(1200px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "";
              }}
              className="group glass-dark relative flex w-full flex-col justify-between overflow-hidden p-6 transition-[border-color,transform] duration-300 ease-out hover:border-brass/65 md:h-[78vh] md:w-[74vw] md:shrink-0 md:p-10 lg:p-12"
            >
              {/* Background Texture */}
              <div className="pointer-events-none absolute inset-0 -z-10">
                <EditorialImage
                  localSrc={area.localImage}
                  fallbackSrc={area.fallbackImage}
                  alt={area.title}
                  sizes="(max-width: 768px) 100vw, 74vw"
                  className="object-cover opacity-16 grayscale contrast-125 transition-transform duration-700 ease-out group-hover:scale-[1.04]"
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
                <DocketLabel>
                  04 // DOSSIER {area.index} · {area.roman}
                </DocketLabel>
                <DocketLabel tone="light-muted" className="hidden text-[10px] sm:inline">
                  {area.forums[0].split("(")[0].trim()}
                </DocketLabel>
              </div>

              {/* Matter Title, Aphorism, Scope & Procedure */}
              <div className="my-auto py-4">
                <h2 className="font-serif text-3xl font-normal leading-[1.02] tracking-[-0.03em] text-[#F5F2EB] sm:text-5xl lg:text-[48px]">
                  {area.title}
                </h2>
                <p className="mt-2 font-serif text-lg italic text-brass">
                  &ldquo;{area.aphorism}&rdquo;
                </p>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#F5F2EB]/75">
                  {area.tagline}
                </p>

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

                <div className="mt-5 border border-hairline-dark bg-obsidian/70 p-4">
                  <div className="flex items-center justify-between">
                    <DocketLabel className="text-[10px]">
                      Procedural Stages
                    </DocketLabel>
                    <DocketLabel tone="light-muted" className="text-[10px]">
                      STAGE {activeProc.step} / 04
                    </DocketLabel>
                  </div>

                  <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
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
                          className={`cursor-pointer border px-3 py-2 text-left transition-colors ${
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

                  <p className="mt-3 border-l-2 border-brass pl-3 text-xs leading-relaxed text-[#F5F2EB]/85 sm:text-sm">
                    {activeProc.detail}
                  </p>
                </div>
              </div>

              {/* Bottom Actions */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-hairline-dark pt-4">
                <EditorialButton
                  variant="primary-dark"
                  onClick={() =>
                    onSelectMatter(area.title, chosenSub || undefined)
                  }
                >
                  <span className="max-w-[240px] truncate">
                    {chosenSub ? `Request Brief: ${chosenSub}` : "Request Brief"}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5 shrink-0 transition-transform duration-200 group-hover:translate-x-1" />
                </EditorialButton>

                <EditorialButton
                  variant="secondary"
                  onClick={() => setSelectedArea(area)}
                >
                  <span>Open Case Brief</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                </EditorialButton>
              </div>
            </article>
          );
        })}

        {/* Crisp End-Spacer */}
        <div className="hidden md:block md:w-[14vw] md:shrink-0" />
      </div>

      {/* Desktop Track Progress */}
      <div className="pointer-events-none absolute bottom-5 left-12 right-56 hidden items-center justify-between md:flex">
        <DocketLabel className="text-[10px]">
          DOSSIER 0{activeDossierNum} / 0{PRACTICE_AREAS.length}
        </DocketLabel>
        <div className="mx-6 h-px flex-1 bg-hairline-dark">
          <div
            className="h-full bg-brass transition-[width] duration-75"
            style={{ width: `${Math.max(8, trackProgress * 100)}%` }}
          />
        </div>
        <DocketLabel tone="light-muted" className="text-[10px]">
          SCROLL TO GLIDE
        </DocketLabel>
      </div>

      <CaseBriefDrawer
        area={selectedArea}
        onClose={() => setSelectedArea(null)}
        onRequestBrief={handleRequestFromDrawer}
      />
    </section>
  );
}
