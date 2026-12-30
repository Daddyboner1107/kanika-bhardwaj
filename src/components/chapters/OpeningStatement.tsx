"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDownRight, ArrowRight } from "lucide-react";
import { HERO_MEDIA, CHAMBER_INFO } from "@/data/chamberInfo";
import { HERO_QUICK_CHIPS } from "@/data/navigation";
import { EditorialImage } from "@/components/ui/EditorialImage";
import { EditorialButton } from "@/components/ui/EditorialButton";
import { DocketLabel } from "@/components/ui/DocketLabel";
import { HairlineDivider } from "@/components/ui/HairlineDivider";
import { ChamberSeal } from "@/components/ui/ChamberSeal";

gsap.registerPlugin(ScrollTrigger);

interface OpeningStatementProps {
  onOpenDrawer: (matterTitle?: string, summary?: string) => void;
}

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

export function OpeningStatement({ onOpenDrawer }: OpeningStatementProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const atmosphereRef = useRef<HTMLDivElement | null>(null);
  const frameRef = useRef<HTMLDivElement | null>(null);
  const portraitWrapRef = useRef<HTMLDivElement | null>(null);
  const lineRefs = useRef<HTMLSpanElement[]>([]);
  const metaRefs = useRef<HTMLDivElement[]>([]);
  const [queryText, setQueryText] = useState("");

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      // Masked editorial headline reveal (starts visible on reduced-motion; smooth upward reveal)
      gsap.from(lineRefs.current, {
        yPercent: 100,
        duration: 0.9,
        stagger: 0.12,
        ease: "power3.out",
      });

      // Subtle metadata stagger
      gsap.from(metaRefs.current, {
        y: 14,
        duration: 0.75,
        stagger: 0.1,
        delay: 0.15,
        ease: "power3.out",
      });

      // Portrait clip-path reveal + scroll-scrubbed scale (1.08 -> 1.0)
      if (frameRef.current) {
        gsap.fromTo(
          frameRef.current,
          { clipPath: "inset(4% 4% 4% 4%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 1.1,
            ease: "power3.out",
          }
        );
      }

      if (atmosphereRef.current) {
        gsap.fromTo(
          atmosphereRef.current,
          { yPercent: 0 },
          {
            yPercent: 6,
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

      if (portraitWrapRef.current) {
        gsap.fromTo(
          portraitWrapRef.current,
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
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const scrollToDossiers = () => {
    const target = document.getElementById("practice")
      ? "#practice"
      : "#act-3";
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
      id="opening"
      ref={sectionRef}
      className="relative z-10 flex min-h-screen w-full items-center overflow-hidden border-b border-hairline-dark bg-obsidian px-4 pb-12 pt-24 text-[#F5F2EB] sm:px-8 lg:px-12"
    >
      {/* Darkened Courtroom Atmospheric Backdrop */}
      <div
        ref={atmosphereRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
      >
        <EditorialImage
          localSrc="/assets/hero-court.webp"
          alt=""
          sizes="100vw"
          className="object-cover opacity-20 brightness-75"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-obsidian/75 via-obsidian/55 to-obsidian" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1440px]">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left 7 Columns: Editorial Typography & Content */}
          <div className="lg:col-span-7">
            <div
              ref={(el) => {
                if (el) metaRefs.current[0] = el;
              }}
              className="inline-flex items-center gap-3 glass-dark px-3.5 py-1.5"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-brass" />
              <DocketLabel className="text-[10px]">
                01 // OPENING STATEMENT · NEW DELHI
              </DocketLabel>
            </div>

            <h1 className="mt-6 font-serif text-[12.5vw] font-normal uppercase leading-[0.88] tracking-[-0.035em] text-[#F5F2EB] sm:text-[8.8vw] lg:text-[84px] xl:text-[98px]">
              <span className="block overflow-hidden">
                <span
                  ref={(el) => {
                    if (el) lineRefs.current[0] = el;
                  }}
                  className="block"
                >
                  ADVOCATE
                </span>
              </span>
              <span className="block overflow-hidden">
                <span
                  ref={(el) => {
                    if (el) lineRefs.current[1] = el;
                  }}
                  className="block"
                >
                  <span className="italic text-brass">KANIKA</span> BHARDWAJ
                </span>
              </span>
            </h1>

            <div
              ref={(el) => {
                if (el) metaRefs.current[1] = el;
              }}
            >
              <p className="mt-6 max-w-xl text-base leading-relaxed text-[#F5F2EB]/80 sm:text-lg">
                Practising before the High Court of Delhi and District Courts
                with disciplined courtroom representation—paired with plain-spoken
                public legal literacy at{" "}
                <span className="text-[#F5F2EB]">
                  {CHAMBER_INFO.socials.instagramHandle}
                </span>
                .
              </p>

              {/* Smart-Intake Bar + Quick Chips */}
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
                    className="min-h-[44px] flex-1 border border-hairline-dark bg-obsidian/80 px-4 py-2.5 text-sm text-[#F5F2EB] placeholder:text-[#F5F2EB]/45 outline-none focus:border-brass"
                  />
                  <EditorialButton type="submit" variant="primary-dark">
                    <span>Request Brief</span>
                    <ArrowDownRight className="h-3.5 w-3.5" />
                  </EditorialButton>
                </form>

                <div className="mt-3.5 flex flex-wrap items-center gap-2">
                  {HERO_QUICK_CHIPS.map((chip) => (
                    <button
                      key={chip.label}
                      type="button"
                      onClick={() =>
                        onOpenDrawer(chip.matter, queryText.trim())
                      }
                      className="docket-code cursor-pointer border border-hairline-dark bg-obsidian/65 px-3 py-1.5 text-[10px] text-[#F5F2EB]/80 transition-colors hover:border-brass hover:text-brass"
                    >
                      {chip.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Primary / Secondary Actions */}
              <div className="mt-6 flex flex-wrap items-center gap-4">
                <EditorialButton
                  variant="secondary"
                  onClick={() => onOpenDrawer()}
                >
                  <span>Request Brief</span>
                  <ArrowDownRight className="h-3.5 w-3.5" />
                </EditorialButton>

                <EditorialButton
                  variant="ghost"
                  onClick={scrollToDossiers}
                >
                  <span>Explore Dossiers</span>
                  <ArrowRight className="h-3.5 w-3.5 text-brass transition-transform duration-200 group-hover:translate-x-1" />
                </EditorialButton>
              </div>
            </div>

            <HairlineDivider className="mt-8" />

            <div className="mt-5 flex items-center justify-between">
              <div>
                <DocketLabel className="text-[10px]">
                  Forums of Practice
                </DocketLabel>
                <p className="mt-1 text-xs text-[#F5F2EB]/70">
                  High Court of Delhi · Saket · Patiala House · Tis Hazari ·
                  Rohini
                </p>
              </div>
              <ChamberSeal tone="light" className="hidden sm:inline-flex" />
            </div>
          </div>

          {/* Right 5 Columns: 3:4 Editorial Portrait Composition */}
          <div className="lg:col-span-5 xl:pr-20">
            <div
              ref={frameRef}
              style={{ clipPath: "inset(4% 4% 4% 4%)" }}
              className="relative mx-auto aspect-[3/4] w-full max-w-[420px] overflow-hidden rounded-t-full rounded-b-xl border border-brass/50 bg-obsidian-soft p-2 shadow-2xl"
            >
              <div className="relative h-full w-full overflow-hidden rounded-t-full rounded-b-lg">
                <div ref={portraitWrapRef} className="relative h-full w-full">
                  <EditorialImage
                    localSrc={HERO_MEDIA.localImage}
                    fallbackSrc={HERO_MEDIA.fallbackImage}
                    alt={HERO_MEDIA.alt}
                    priority
                    sizes="(max-width: 1024px) 92vw, 440px"
                    className="object-cover object-top"
                  />
                </div>
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian/90 via-transparent to-obsidian/15" />

                <div className="absolute inset-x-3 bottom-3 glass-dark px-4 py-3">
                  <DocketLabel className="text-[9px] leading-relaxed">
                    CHAMBER OF ADV. KANIKA BHARDWAJ // DELHI HIGH COURT
                  </DocketLabel>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Subtle Bottom Scroll Cue */}
        <div className="mt-8 hidden items-center gap-3 lg:flex">
          <span className="h-px w-10 bg-brass/70" />
          <button
            type="button"
            onClick={() =>
              window.dispatchEvent(
                new CustomEvent("kb:scroll-to", { detail: { target: "#advocate" } })
              )
            }
            className="docket-code cursor-pointer text-[10px] text-[#F5F2EB]/60 transition-colors hover:text-brass"
          >
            SCROLL TO ENTER CHAMBER ↓
          </button>
        </div>
      </div>
    </section>
  );
}
