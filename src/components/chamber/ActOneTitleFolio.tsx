"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDownRight, ArrowRight } from "lucide-react";
import { HERO_MEDIA } from "@/data/chamberData";
import { EditorialImage } from "@/components/chamber/EditorialImage";
import { ChamberSeal } from "@/components/chamber/ChamberSeal";

gsap.registerPlugin(ScrollTrigger);

export function ActOneTitleFolio() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const frameRef = useRef<HTMLDivElement | null>(null);
  const portraitRef = useRef<HTMLImageElement | null>(null);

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
          {/* Left Column: Stacked Display Serif + 2-line Thesis + CTAs */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-3 glass-dark px-3.5 py-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-brass" />
              <span className="docket-code text-[10px] text-brass">
                ACT I // DIGITAL CHAMBER · NEW DELHI
              </span>
            </div>

            <h1 className="mt-6 font-serif text-[14vw] font-normal uppercase leading-[0.86] tracking-[-0.035em] text-[#F5F2EB] sm:text-[9.5vw] lg:text-[86px] xl:text-[100px]">
              ADVOCATE
              <br />
              <span className="italic text-brass">KANIKA</span> BHARDWAJ
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#F5F2EB]/80 sm:text-lg">
              Delhi High Court &amp; Supreme Court litigation counsel—delivering
              principled courtroom representation alongside public legal
              literacy at <span className="text-[#F5F2EB]">@advocate.kanika</span>.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => scrollTo("#act-5")}
                className="docket-code inline-flex cursor-pointer items-center gap-3 bg-brass px-6 py-4 text-obsidian transition-colors hover:bg-[#F5F2EB]"
              >
                <span>Request Brief</span>
                <ArrowDownRight className="h-3.5 w-3.5" />
              </button>

              <button
                type="button"
                onClick={() => scrollTo("#act-3")}
                className="docket-code inline-flex cursor-pointer items-center gap-2.5 glass-dark px-6 py-4 text-[#F5F2EB] transition-colors hover:border-brass hover:text-brass"
              >
                <span>Explore Dossiers</span>
                <ArrowRight className="h-3.5 w-3.5 text-brass" />
              </button>
            </div>

            <div className="mt-10 flex items-center justify-between border-t border-hairline-dark pt-5">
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
