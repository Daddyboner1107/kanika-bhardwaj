"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { EditorialImage } from "@/components/ui/EditorialImage";
import { DocketLabel } from "@/components/ui/DocketLabel";
import { HairlineDivider } from "@/components/ui/HairlineDivider";
import { StaggerGroup, StaggerItem } from "@/components/motion/EditorialReveal";
import { SplitTextReveal } from "@/components/motion/SplitTextReveal";

gsap.registerPlugin(ScrollTrigger);

const PHILOSOPHY_TEXT =
  "The courtroom is governed by procedure, precedent, and documentary precision. Yet outside it, the law often feels deliberately opaque. This chamber bridges both worlds—disciplined representation before Delhi courts, paired with plain-spoken legal literacy citizens can understand.";

const PRINCIPLES = [
  {
    roman: "Principle I",
    title: "Law.",
    desc: "Statute first, sentiment second. Every brief is grounded in what the governing provision—BNS, BNSS, HMA, or NI Act—actually mandates.",
  },
  {
    roman: "Principle II",
    title: "Clarity.",
    desc: "Clients should understand where their matter stands, what procedural step comes next, and what documentary record it depends upon.",
  },
  {
    roman: "Principle III",
    title: "Timing.",
    desc: "Limitation windows, statutory notices, and interim applications—in litigation, procedural timing is often as decisive as the argument itself.",
  },
];

export function Philosophy() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const wordRefs = useRef<HTMLSpanElement[]>([]);
  const words = PHILOSOPHY_TEXT.split(" ");

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      gsap.set(wordRefs.current, { opacity: 1 });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        wordRefs.current,
        { opacity: 0.42 },
        {
          opacity: 1,
          stagger: 0.03,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 72%",
            end: "center center",
            scrub: 0.6,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="philosophy"
      ref={sectionRef}
      className="relative z-10 overflow-hidden border-b border-hairline-dark bg-obsidian px-4 py-24 text-[#F5F2EB] sm:px-8 lg:px-12 lg:py-32"
    >
      {/* Restrained Gold Texture Veil */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <EditorialImage
          localSrc="/assets/gold-texture.webp"
          alt=""
          sizes="100vw"
          className="object-cover opacity-[0.09]"
        />
        <div className="absolute inset-0 bg-obsidian/75" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1440px]">
        <div className="mb-10 flex flex-col justify-between gap-4 pb-6 lg:flex-row lg:items-end">
          <div>
            <DocketLabel>03 // PHILOSOPHY &amp; PRINCIPLES</DocketLabel>
            <SplitTextReveal
              text="Law. Clarity. Timing."
              italicWords={["Clarity"]}
              className="mt-3 font-serif text-4xl font-normal tracking-[-0.03em] text-[#F5F2EB] sm:text-5xl lg:text-6xl"
            />
          </div>
          <blockquote className="max-w-md border-l border-brass/60 pl-4 font-serif text-base italic text-[#F5F2EB]/75">
            &ldquo;Vigilantibus non dormientibus jura subveniunt&rdquo; — The
            law assists those who are vigilant over their rights.
          </blockquote>
        </div>
        <HairlineDivider tone="brass" className="mb-10" />

        <p className="max-w-5xl font-serif text-3xl font-normal leading-[1.24] tracking-[-0.025em] text-[#F5F2EB] sm:text-5xl lg:text-[44px]">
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

        <StaggerGroup className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-3" stagger={0.1}>
          {PRINCIPLES.map((item) => (
            <StaggerItem key={item.title}>
              <article className="group glass-dark relative h-full p-7 transition-colors duration-300 hover:border-brass/55">
                <div className="mb-4 h-px w-8 bg-brass/60 transition-all duration-300 group-hover:w-16 group-hover:bg-brass" />
                <DocketLabel className="text-[10px]">{item.roman}</DocketLabel>
                <h3 className="mt-3 font-serif text-3xl font-normal text-[#F5F2EB]">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#F5F2EB]/75">
                  {item.desc}
                </p>
              </article>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
