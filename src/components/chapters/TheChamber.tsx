"use client";

import { Mail, MapPin, Phone } from "lucide-react";
import { CHAMBER_INFO } from "@/data/chamberInfo";
import { CHAMBER_FAQS } from "@/data/faqs";
import { DocketLabel } from "@/components/ui/DocketLabel";
import { HairlineDivider } from "@/components/ui/HairlineDivider";
import { EditorialReveal } from "@/components/motion/EditorialReveal";

export function TheChamber() {
  return (
    <section
      id="chamber"
      className="relative z-10 border-b border-hairline bg-[#F4F1EA] px-4 py-20 text-[#121316] sm:px-8 lg:px-12 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="mb-12 flex flex-col justify-between gap-4 border-b border-hairline pb-7 md:flex-row md:items-end">
          <div>
            <DocketLabel tone="brass-muted">
              08 // THE CHAMBER · COORDINATES &amp; PROTOCOL
            </DocketLabel>
            <h2 className="mt-3 font-serif text-4xl font-normal tracking-[-0.03em] text-[#121316] sm:text-5xl">
              Locations &amp;{" "}
              <span className="italic text-brass-muted">Questions</span>
            </h2>
          </div>
          <DocketLabel tone="dark-muted" className="text-[10px]">
            {CHAMBER_INFO.hours}
          </DocketLabel>
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left 5 Columns: Verified Chamber Addresses & Direct Contact */}
          <EditorialReveal tier="subtle" className="space-y-7 lg:col-span-5">
            <div className="border border-hairline bg-[#E8E3D6]/60 p-6 sm:p-8">
              <DocketLabel tone="brass-muted" className="text-[10px]">
                Chamber Coordinates
              </DocketLabel>

              <div className="mt-5 space-y-5 text-sm text-[#121316]">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brass-muted" />
                  <div>
                    <p className="docket-code text-[10px] text-brass-muted">
                      Court Chamber
                    </p>
                    <p className="mt-1 font-medium">
                      {CHAMBER_INFO.addresses.courtChamber}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brass-muted" />
                  <div>
                    <p className="docket-code text-[10px] text-brass-muted">
                      Chamber Office
                    </p>
                    <p className="mt-1 font-medium">
                      {CHAMBER_INFO.addresses.officeAddress}
                    </p>
                  </div>
                </div>
              </div>

              <HairlineDivider tone="light" className="my-6" />

              <div className="space-y-3 text-sm">
                <a
                  href={CHAMBER_INFO.phoneHref}
                  className="flex items-center gap-3 font-medium text-[#121316] hover:text-brass-muted"
                >
                  <Phone className="h-4 w-4 text-brass-muted" />
                  <span>{CHAMBER_INFO.phoneDisplay}</span>
                </a>
                <a
                  href={`mailto:${CHAMBER_INFO.email}`}
                  className="flex items-center gap-3 font-medium text-[#121316] hover:text-brass-muted"
                >
                  <Mail className="h-4 w-4 text-brass-muted" />
                  <span>{CHAMBER_INFO.email}</span>
                </a>
              </div>

              <div className="mt-6">
                <a
                  href={CHAMBER_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="docket-code inline-flex min-h-[44px] items-center gap-2 border border-[#121316] px-5 py-2.5 text-[10px] text-[#121316] transition-colors hover:bg-[#121316] hover:text-[#F5F2EB]"
                >
                  WhatsApp Chamber Desk →
                </a>
              </div>
            </div>
          </EditorialReveal>

          {/* Right 7 Columns: 6 BCI-Compliant FAQs */}
          <div className="lg:col-span-7">
            <DocketLabel tone="brass-muted" className="text-[10px]">
              Frequently Asked Questions
            </DocketLabel>
            <div className="mt-4 divide-y divide-hairline border-y border-hairline">
              {CHAMBER_FAQS.map((faq) => (
                <details key={faq.question} className="group py-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-serif text-xl font-normal text-[#121316] sm:text-2xl">
                    <span>{faq.question}</span>
                    <span className="font-mono text-lg text-brass-muted transition-transform group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#52545C]">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
