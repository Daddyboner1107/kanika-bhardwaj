"use client";

import { CHAMBER_INFO } from "@/data/chamberInfo";
import { EditorialImage } from "@/components/ui/EditorialImage";
import { DocketLabel } from "@/components/ui/DocketLabel";
import { HairlineDivider } from "@/components/ui/HairlineDivider";
import { EditorialReveal, StaggerGroup, StaggerItem } from "@/components/motion/EditorialReveal";
import { SplitTextReveal } from "@/components/motion/SplitTextReveal";
import { ClipImageReveal } from "@/components/motion/ClipImageReveal";

export function TheAdvocate() {
  return (
    <section
      id="advocate"
      className="relative z-10 border-b border-hairline bg-[#F4F1EA] px-4 py-20 text-[#121316] sm:px-8 lg:px-12 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left 6 Columns: Chamber & Editorial Image */}
          <div className="lg:col-span-6">
            <ClipImageReveal>
              <div className="group relative aspect-[4/3] w-full overflow-hidden border border-hairline bg-obsidian">
                <EditorialImage
                  localSrc="/assets/chamber.webp"
                  fallbackSrc="/assets/case_dossier.jpg"
                  alt="Chambers of Advocate Kanika Bhardwaj — New Delhi"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian/55 via-transparent to-transparent" />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-5 top-4 font-serif text-6xl italic leading-none text-[#F5F2EB]/18 select-none"
                >
                  02
                </span>
                <div className="absolute bottom-4 left-4 glass-dark px-3.5 py-2 transition-transform duration-300 group-hover:translate-y-[-2px]">
                  <DocketLabel className="text-[9px]">
                    SAKET COURT COMPLEX · GREATER KAILASH-1
                  </DocketLabel>
                </div>
              </div>
            </ClipImageReveal>
          </div>

          {/* Right 6 Columns: Advocate Introduction & Verified Practice */}
          <EditorialReveal tier="medium" delay={0.08} className="lg:col-span-6">
            <DocketLabel tone="brass-muted">
              02 // THE ADVOCATE · NEW DELHI
            </DocketLabel>

            <SplitTextReveal
              text="Principled Counsel, Accessible Literacy."
              italicWords={["Accessible"]}
              italicClassName="italic text-brass-muted"
              className="mt-4 font-serif text-4xl font-normal leading-[1.02] tracking-[-0.03em] text-[#121316] sm:text-5xl lg:text-6xl"
            />

            <div className="mt-6 space-y-4 text-base leading-relaxed text-[#52545C]">
              <p>
                {CHAMBER_INFO.advocateName} practises before the High Court of
                Delhi and Delhi&apos;s District &amp; Sessions Courts—including
                Saket, Patiala House, Tis Hazari, and Rohini—alongside
                appearances before the Supreme Court of India.
              </p>
              <p>
                Every engagement begins with a structured case-mapping review:
                documentary records, statutory limitation, and interim relief
                options are examined carefully before a pleading is drafted.
                Alongside litigation, she leads public legal-literacy
                initiatives via{" "}
                <a
                  href={CHAMBER_INFO.socials.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-[#121316] underline decoration-brass underline-offset-4 hover:text-brass-muted"
                >
                  {CHAMBER_INFO.socials.instagramHandle}
                </a>
                .
              </p>
            </div>

            <HairlineDivider tone="light" className="my-8" />

            <StaggerGroup className="grid grid-cols-1 gap-6 sm:grid-cols-2" stagger={0.1}>
              <StaggerItem className="border border-hairline bg-[#E8E3D6]/40 p-4 transition-colors duration-300 hover:border-brass-muted">
                <DocketLabel tone="brass-muted" className="text-[10px]">
                  Court Chamber
                </DocketLabel>
                <p className="mt-1.5 text-sm font-medium text-[#121316]">
                  {CHAMBER_INFO.addresses.courtChamber}
                </p>
              </StaggerItem>
              <StaggerItem className="border border-hairline bg-[#E8E3D6]/40 p-4 transition-colors duration-300 hover:border-brass-muted">
                <DocketLabel tone="brass-muted" className="text-[10px]">
                  Chamber Office
                </DocketLabel>
                <p className="mt-1.5 text-sm font-medium text-[#121316]">
                  {CHAMBER_INFO.addresses.officeAddress}
                </p>
              </StaggerItem>
            </StaggerGroup>
          </EditorialReveal>
        </div>
      </div>
    </section>
  );
}
