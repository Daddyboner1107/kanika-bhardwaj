"use client";

import { useState } from "react";
import { ArrowUpRight, Play, Tv } from "lucide-react";
import { AWARENESS_ITEMS, type AwarenessItem } from "@/data/media";
import { EditorialImage } from "@/components/ui/EditorialImage";
import { DocketLabel } from "@/components/ui/DocketLabel";
import { JournalReader } from "@/components/interactions/JournalReader";
import { EditorialReveal } from "@/components/motion/EditorialReveal";
import { SplitTextReveal } from "@/components/motion/SplitTextReveal";
import { ClipImageReveal } from "@/components/motion/ClipImageReveal";

export function CourtroomMedia() {
  const [openItem, setOpenItem] = useState<AwarenessItem | null>(null);
  const broadcastItem = AWARENESS_ITEMS.find((i) => i.format === "BROADCAST");

  if (!broadcastItem) return null;

  return (
    <section
      id="media"
      className="relative z-10 border-b border-hairline-dark bg-obsidian px-4 py-20 text-[#F5F2EB] sm:px-8 lg:px-12 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="mb-10 flex flex-col justify-between gap-4 border-b border-hairline-dark pb-6 md:flex-row md:items-end">
          <div>
            <DocketLabel>06 // COURTROOM &amp; MEDIA PRESENCE</DocketLabel>
            <SplitTextReveal
              text="Public Legal Literacy"
              italicWords={["Literacy"]}
              className="mt-3 font-serif text-4xl font-normal tracking-[-0.03em] text-[#F5F2EB] sm:text-5xl"
            />
          </div>
          <DocketLabel tone="light-muted" className="text-[10px]">
            DD NATIONAL · @ADVOCATE.KANIKA
          </DocketLabel>
        </div>

        <EditorialReveal tier="medium">
        <article
          onClick={() => setOpenItem(broadcastItem)}
          className="group glass-dark grid cursor-pointer grid-cols-1 overflow-hidden transition-colors hover:border-brass lg:grid-cols-12"
        >
          <div className="relative aspect-[16/10] overflow-hidden bg-obsidian-soft lg:col-span-6 lg:aspect-auto lg:min-h-[360px]">
            <ClipImageReveal className="h-full w-full">
              <EditorialImage
                localSrc={broadcastItem.localImage}
                fallbackSrc={broadcastItem.fallbackImage}
                alt={broadcastItem.title}
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover opacity-90 transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </ClipImageReveal>
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian/85 via-obsidian/20 to-transparent" />

            <div className="glass-dark absolute left-4 top-4 inline-flex items-center gap-2 px-3 py-1.5">
              <Tv className="h-3.5 w-3.5 text-brass" />
              <DocketLabel className="text-[9px]">
                DD NATIONAL BROADCAST
              </DocketLabel>
            </div>

            <div className="absolute bottom-4 right-4 flex h-12 w-12 items-center justify-center rounded-full border border-brass bg-obsidian/85 text-brass transition-transform group-hover:scale-110">
              <Play className="h-4 w-4 translate-x-0.5" />
            </div>
          </div>

          <div className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-6">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <DocketLabel className="text-[10px]">
                  {broadcastItem.channel}
                </DocketLabel>
                <DocketLabel tone="light-muted" className="text-[10px]">
                  {broadcastItem.metaLabel}
                </DocketLabel>
              </div>

              <h3 className="mt-4 font-serif text-3xl font-normal leading-tight tracking-[-0.03em] text-[#F5F2EB] sm:text-4xl">
                {broadcastItem.title}
              </h3>

              <p className="mt-4 text-sm leading-relaxed text-[#F5F2EB]/75 sm:text-base">
                {broadcastItem.excerpt}
              </p>
            </div>

            <div className="mt-8 flex items-center justify-between border-t border-hairline-dark pt-5">
              <DocketLabel tone="light-muted" className="text-[10px]">
                {broadcastItem.category}
              </DocketLabel>
              <span className="docket-code inline-flex items-center gap-2 text-[10px] text-brass">
                Read Summary{" "}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </div>
          </div>
        </article>
        </EditorialReveal>
      </div>

      <JournalReader item={openItem} onClose={() => setOpenItem(null)} />
    </section>
  );
}
