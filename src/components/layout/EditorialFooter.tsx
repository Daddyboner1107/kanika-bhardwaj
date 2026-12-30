"use client";

import Link from "next/link";
import { Instagram, Linkedin, Youtube } from "lucide-react";
import { CHAMBER_INFO } from "@/data/chamberInfo";
import { ChamberSeal } from "@/components/ui/ChamberSeal";
import { DocketLabel } from "@/components/ui/DocketLabel";
import { EditorialReveal } from "@/components/motion/EditorialReveal";

export function EditorialFooter() {
  const reopenDisclaimer = () => {
    window.dispatchEvent(new Event("kb:open-bci-modal"));
  };

  return (
    <EditorialReveal tier="subtle" className="mt-16 border-t border-hairline-dark pt-10">
      <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
        <div className="space-y-3">
          <DocketLabel className="text-[10px]">Official Channels</DocketLabel>
          <div className="flex flex-wrap gap-6 text-sm text-[#F5F2EB]/80">
            <a
              href={CHAMBER_INFO.socials.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 hover:text-brass"
            >
              <Instagram className="h-4 w-4 text-brass" />
              <span>{CHAMBER_INFO.socials.instagramHandle}</span>
            </a>
            <a
              href={CHAMBER_INFO.socials.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 hover:text-brass"
            >
              <Youtube className="h-4 w-4 text-brass" />
              <span>{CHAMBER_INFO.socials.youtubeHandle}</span>
            </a>
            <a
              href={CHAMBER_INFO.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 hover:text-brass"
            >
              <Linkedin className="h-4 w-4 text-brass" />
              <span>LinkedIn</span>
            </a>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() =>
              window.dispatchEvent(
                new CustomEvent("kb:scroll-to", { detail: { target: "#opening" } })
              )
            }
            className="docket-code cursor-pointer border border-hairline-dark px-3.5 py-2 text-[10px] text-[#F5F2EB]/75 transition-colors hover:border-brass hover:text-brass"
          >
            Back to Top ↑
          </button>
          <ChamberSeal tone="light" scrubRotate={false} />
        </div>
      </div>

      <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-hairline-dark pt-6 text-[11px] text-[#F5F2EB]/55 sm:flex-row sm:items-center">
        <div>
          <p>© {new Date().getFullYear()} {CHAMBER_INFO.chamberTitle}.</p>
          <p className="mt-1 text-[10px] text-[#F5F2EB]/45">
            BCI Rule 36: This website is strictly informational and does not
            solicit work or advertise.
          </p>
        </div>
        <div className="flex items-center gap-6">
          <button
            type="button"
            onClick={reopenDisclaimer}
            className="cursor-pointer underline decoration-[#F5F2EB]/30 underline-offset-4 hover:text-brass"
          >
            BCI Rule 36 Disclosure
          </button>
          <Link
            href="/admin"
            className="underline decoration-[#F5F2EB]/30 underline-offset-4 hover:text-brass"
          >
            Chamber CRM
          </Link>
        </div>
      </div>
    </EditorialReveal>
  );
}
