"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";
import { SITUATION_STAGES } from "@/data/chamberData";

gsap.registerPlugin(ScrollTrigger);

interface ActTwoManifestoProps {
  onOpenDrawer: (matterTitle?: string, summary?: string) => void;
}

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

export function ActTwoManifesto({ onOpenDrawer }: ActTwoManifestoProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const wordRefs = useRef<HTMLSpanElement[]>([]);
  const ringRefs = useRef<SVGCircleElement[]>([]);
  const communityCountRef = useRef<HTMLSpanElement | null>(null);
  const [selectedStageIdx, setSelectedStageIdx] = useState(0);

  const words = MANIFESTO_TEXT.split(" ");
  const activeStage = SITUATION_STAGES[selectedStageIdx];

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

      if (communityCountRef.current) {
        const counterObj = { v: 0 };
        ScrollTrigger.create({
          trigger: communityCountRef.current,
          start: "top 90%",
          once: true,
          onEnter: () => {
            gsap.to(counterObj, {
              v: 300,
              duration: 1.5,
              ease: "power2.out",
              onUpdate: () => {
                if (communityCountRef.current) {
                  communityCountRef.current.textContent = `${Math.round(counterObj.v)}K+`;
                }
              },
            });
          },
        });
      }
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
        {/* Momento Legal Cadence + Opening Legal Maxim */}
        <div className="mb-8 flex flex-col justify-between gap-4 border-b border-hairline-dark pb-6 lg:flex-row lg:items-end">
          <div>
            <p className="docket-code text-brass">
              ACT II // Counsel&apos;s Manifesto
            </p>
            <h2 className="mt-2 font-serif text-4xl font-normal tracking-[-0.03em] text-[#F5F2EB] sm:text-5xl">
              Law. <span className="italic text-brass">Clarity.</span> Timing.
            </h2>
          </div>
          <blockquote className="max-w-md border-l border-brass/60 pl-4 font-serif text-base italic text-[#F5F2EB]/75">
            &ldquo;Vigilantibus non dormientibus jura subveniunt&rdquo; — The
            law assists those who are vigilant, not those who sleep over their
            rights.
          </blockquote>
        </div>

        <p className="max-w-5xl font-serif text-3xl font-normal leading-[1.22] tracking-[-0.025em] text-[#F5F2EB] sm:text-5xl lg:text-[44px]">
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

        {/* Triad Positioning: Law. Clarity. Timing. */}
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-3">
          {[
            {
              roman: "Principle I",
              title: "Law.",
              desc: "Statute first, sentiment second. Every brief is built on what the provision actually says — BNSS, NI Act, PWDVA — not on hearsay.",
            },
            {
              roman: "Principle II",
              title: "Clarity.",
              desc: "You will always know where your matter stands, what happens next, and what it depends on. No decoding required.",
            },
            {
              roman: "Principle III",
              title: "Timing.",
              desc: "Limitation periods, bail windows, notice deadlines — in law, the right step taken late is the wrong step. We move when it matters.",
            },
          ].map((triad) => (
            <div key={triad.title} className="glass-dark p-6">
              <span className="docket-code text-[10px] text-brass">
                {triad.roman}
              </span>
              <h3 className="mt-2 font-serif text-3xl font-normal text-[#F5F2EB]">
                {triad.title}
              </h3>
              <p className="mt-2.5 text-xs leading-relaxed text-[#F5F2EB]/75 sm:text-sm">
                {triad.desc}
              </p>
            </div>
          ))}
        </div>

        {/* 3-Part Credential Strip with Animated SVG Rings */}
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-3">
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
                  {idx === 1 ? (
                    <>
                      <span ref={communityCountRef}>300K+</span> Legal Awareness
                      Community
                    </>
                  ) : (
                    item.value
                  )}
                </p>
                <p className="docket-code mt-1 text-[10px] text-brass">
                  {item.label}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Grumbles Haanan Pattern: Interactive "Where Do You Stand?" Stage Selector */}
        <div className="mt-14 border-t border-hairline-dark pt-10">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="docket-code text-[10px] text-brass">
                Interactive Triage · Select Your Stage
              </p>
              <h3 className="mt-1 font-serif text-3xl font-normal text-[#F5F2EB] sm:text-4xl">
                Where do you <span className="italic text-brass">stand?</span>
              </h3>
            </div>
            <span className="docket-code text-[10px] text-[#F5F2EB]/55">
              CLICK A STAGE FOR RECOMMENDED NEXT STEPS
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {SITUATION_STAGES.map((stage, idx) => {
              const selected = idx === selectedStageIdx;
              return (
                <button
                  key={stage.step}
                  type="button"
                  onClick={() => setSelectedStageIdx(idx)}
                  className={`flex cursor-pointer flex-col justify-between border p-5 text-left transition-colors ${
                    selected
                      ? "border-brass bg-brass/20 text-[#F5F2EB]"
                      : "glass-dark text-[#F5F2EB]/80 hover:border-brass/60"
                  }`}
                >
                  <div>
                    <span className="docket-code text-[10px] text-brass">
                      Stage {stage.step}
                    </span>
                    <p className="mt-2 font-serif text-2xl font-medium leading-snug text-[#F5F2EB]">
                      {stage.title}
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#F5F2EB]/70">
                      {stage.subtitle}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Dynamic 3 Recommended Next Steps Panel */}
          <div className="mt-5 glass-dark p-6 sm:p-8">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
              <div className="flex-1">
                <p className="docket-code text-[10px] text-brass">
                  Recommended Next Steps · {activeStage.title}
                </p>
                <ol className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
                  {activeStage.nextSteps.map((stepText, i) => (
                    <li
                      key={i}
                      className="border-l border-brass/60 pl-3.5 text-xs leading-relaxed text-[#F5F2EB]/85 sm:text-sm"
                    >
                      <span className="docket-code mb-1 block text-[9px] text-brass">
                        Step 0{i + 1}
                      </span>
                      {stepText}
                    </li>
                  ))}
                </ol>
              </div>

              <div className="shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    onOpenDrawer(
                      activeStage.matterTitle,
                      `Stage: ${activeStage.title} (${activeStage.subtitle}). `
                    )
                  }
                  className="docket-code inline-flex cursor-pointer items-center gap-2.5 bg-brass px-6 py-3.5 text-obsidian transition-colors hover:bg-[#F5F2EB]"
                >
                  <span>Start a Brief on This Stage</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
