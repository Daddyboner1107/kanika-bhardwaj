"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDownRight, ArrowRight } from "lucide-react";
import { HERO_MEDIA } from "@/data/chamberData";
import { EditorialImage } from "@/components/chamber/EditorialImage";
import { ChamberSeal } from "@/components/chamber/ChamberSeal";

gsap.registerPlugin(ScrollTrigger);

interface ActOneTitleFolioProps {
  onOpenDrawer: (matterTitle?: string, summary?: string) => void;
}

const HERO_CHIPS = [
  { label: "Matrimonial / Family", matter: "Matrimonial & Family Law" },
  { label: "Bail / FIR / Criminal", matter: "Criminal Defence & Bail [BNSS]" },
  { label: "Property / Civil", matter: "Civil & Property Disputes" },
  { label: "Notice / Contract", matter: "Advisory & Corporate" },
];

function inferMatterFromQuery(text: string): string {
  const q = text.toLowerCase();
  if (/bail|fir|arrest|police|138|cheque|criminal|bnss/.test(q)) {
    return "Criminal Defence & Bail [BNSS]";
  }
  if (/divorce|custody|maintenance|family|matrimonial|wife|husband|dv/.test(q)) {
    return "Matrimonial & Family Law";
  }
  if (/property|partition|rent|tenant|landlord|flat|builder|rera|stay/.test(q)) {
    return "Civil & Property Disputes";
  }
  if (/contract|notice|defamation|startup|founder|posh|creator|ip/.test(q)) {
    return "Advisory & Corporate";
  }
  return "Matrimonial & Family Law";
}

export function ActOneTitleFolio({ onOpenDrawer }: ActOneTitleFolioProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const frameRef = useRef<HTMLDivElement | null>(null);
  const portraitRef = useRef<HTMLImageElement | null>(null);
  const [queryText, setQueryText] = useState("");

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      if (portraitRef.current) {
        gsap.fromTo(
          portraitRef.current,
          { scale: 1.08 },
          {
            scale: 1.0,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top top",
              end: "bottom top",
              scrub: 1,
            },
          }
        );
      }

      if (frameRef.current) {
        gsap.fromTo(
          frameRef.current,
          { clipPath: "inset(4% 4% 4% 4%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top top",
              end: "60% top",
              scrub: 1,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const scrollTo = (target: string) => {
    window.dispatchEvent(
      new CustomEvent("kb:scroll-to", { detail: { target } })
    );
  };

  const handleRouteQuery = (e: React.FormEvent) => {
    e.preventDefault();
    const matter = inferMatterFromQuery(queryText);
    onOpenDrawer(matter, queryText.trim());
  };

  return (
    <section
      id="act-1"
      ref={sectionRef}
      className="relative z-10 flex min-h-screen w-full items-center overflow-hidden border-b border-hairline-dark bg-obsidian px-4 pb-12 pt-20 text-[#F5F2EB] sm:px-8 lg:px-12"
    >
      {/* Subtle Architectural Court Backdrop (/assets/hero-court.webp) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <img
          src="/assets/hero-court.webp"
          alt=""
          className="h-full w-full object-cover opacity-20 brightness-75"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-obsidian/70 via-obsidian/55 to-obsidian" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1440px]">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Stacked Display Serif + Thesis + Smart Intake */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-3 glass-dark px-3.5 py-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-brass" />
              <span className="docket-code text-[10px] text-brass">
                ACT I // DIGITAL CHAMBER · NEW DELHI
              </span>
            </div>

            <h1 className="mt-5 font-serif text-[13vw] font-normal uppercase leading-[0.86] tracking-[-0.035em] text-[#F5F2EB] sm:text-[9vw] lg:text-[82px] xl:text-[94px]">
              ADVOCATE
              <br />
              <span className="italic text-brass">KANIKA</span>
              <br />
              BHARDWAJ
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#F5F2EB]/80 sm:text-lg">
              Delhi High Court &amp; Supreme Court litigation counsel—delivering
              principled courtroom representation alongside public legal
              literacy at <span className="text-[#F5F2EB]">@advocate.kanika</span>.
            </p>

            {/* Sfera Pattern: "Describe Your Need" Smart Intake Bar */}
            <div className="mt-7 glass-dark p-4 sm:p-5">
              <form
                onSubmit={handleRouteQuery}
                className="flex flex-col gap-3 sm:flex-row"
              >
                <input
                  type="text"
                  value={queryText}
                  onChange={(e) => setQueryText(e.target.value)}
                  placeholder="Briefly describe what you need help with..."
                  aria-label="Briefly describe what you need help with"
                  className="flex-1 border border-hairline-dark bg-obsidian/80 px-4 py-3 text-sm text-[#F5F2EB] placeholder:text-[#F5F2EB]/45 outline-none focus:border-brass"
                />
                <button
                  type="submit"
                  className="docket-code inline-flex cursor-pointer items-center justify-center gap-2 bg-brass px-6 py-3 text-obsidian transition-colors hover:bg-[#F5F2EB]"
                >
                  <span>Route My Query →</span>
                </button>
              </form>

              <div className="mt-3.5 flex flex-wrap items-center gap-2">
                {HERO_CHIPS.map((chip) => (
                  <button
                    key={chip.label}
                    type="button"
                    onClick={() => onOpenDrawer(chip.matter, queryText.trim())}
                    className="docket-code cursor-pointer border border-hairline-dark bg-obsidian/60 px-3 py-1.5 text-[10px] text-[#F5F2EB]/80 transition-colors hover:border-brass hover:text-brass"
                  >
                    {chip.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onOpenDrawer()}
                className="docket-code inline-flex cursor-pointer items-center gap-3 border border-brass/70 bg-transparent px-5 py-3 text-brass transition-colors hover:bg-brass hover:text-obsidian"
              >
                <span>Open Consultation Drawer</span>
                <ArrowDownRight className="h-3.5 w-3.5" />
              </button>

              <button
                type="button"
                onClick={() => scrollTo("#act-3")}
                className="docket-code inline-flex cursor-pointer items-center gap-2 px-4 py-3 text-[#F5F2EB]/75 transition-colors hover:text-brass"
              >
                <span>Explore Dossiers</span>
                <ArrowRight className="h-3.5 w-3.5 text-brass" />
              </button>
            </div>

            <div className="mt-8 flex items-center justify-between border-t border-hairline-dark pt-5">
              <div>
                <p className="docket-code text-[10px] text-brass">
                  Forums of Practice
                </p>
                <p className="mt-1 text-xs text-[#F5F2EB]/70">
                  High Court of Delhi · Supreme Court of India · Saket &amp;
                  Patiala House Courts
                </p>
              </div>
              <ChamberSeal tone="light" className="hidden sm:inline-flex" />
            </div>
          </div>

          {/* Right Column: Tall 3:4 Arch-Top Editorial Portrait Frame (/assets/portrait.jpg) */}
          <div className="lg:col-span-5">
            <div
              ref={frameRef}
              style={{ clipPath: "inset(4% 4% 4% 4%)" }}
              className="relative mx-auto aspect-[3/4] w-full max-w-[440px] overflow-hidden rounded-t-full rounded-b-xl border border-brass/50 bg-obsidian-soft p-2 shadow-2xl"
            >
              <div className="relative h-full w-full overflow-hidden rounded-t-full rounded-b-lg">
                <EditorialImage
                  ref={portraitRef}
                  localSrc={HERO_MEDIA.localImage}
                  fallbackSrc={HERO_MEDIA.fallbackImage}
                  alt={HERO_MEDIA.alt}
                  className="h-full w-full object-cover object-top"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian/90 via-transparent to-obsidian/15" />

                <div className="absolute inset-x-3 bottom-3 glass-dark px-4 py-3">
                  <p className="docket-code text-[9px] leading-relaxed text-brass">
                    CHAMBER OF ADV. KANIKA BHARDWAJ // DELHI HIGH COURT &amp;
                    SUPREME COURT
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
