"use client";

import { useState } from "react";
import { ArrowUpRight, Play, Search } from "lucide-react";
import { AWARENESS_ITEMS, type AwarenessItem } from "@/data/media";
import { EditorialImage } from "@/components/ui/EditorialImage";
import { DocketLabel } from "@/components/ui/DocketLabel";
import { JournalReader } from "@/components/interactions/JournalReader";
import { EditorialReveal } from "@/components/motion/EditorialReveal";
import { SplitTextReveal } from "@/components/motion/SplitTextReveal";

type FilterTab = "ALL" | AwarenessItem["format"];

const FILTER_TABS: Array<{ label: string; value: FilterTab }> = [
  { label: "All", value: "ALL" },
  { label: "Reels", value: "REEL" },
  { label: "Briefings", value: "ARTICLE" },
  { label: "Broadcast", value: "BROADCAST" },
];

export function LegalJournal() {
  const [activeTab, setActiveTab] = useState<FilterTab>("ALL");
  const [searchTerm, setSearchTerm] = useState("");
  const [activeItem, setActiveItem] = useState<AwarenessItem | null>(null);

  const journalItems = AWARENESS_ITEMS.filter((item) => {
    const matchesTab = activeTab === "ALL" || item.format === activeTab;
    const q = searchTerm.trim().toLowerCase();
    const matchesQuery =
      !q ||
      item.title.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q) ||
      item.excerpt.toLowerCase().includes(q);
    return matchesTab && matchesQuery;
  });

  const leftCol = journalItems.filter((_, idx) => idx % 2 === 0);
  const rightCol = journalItems.filter((_, idx) => idx % 2 === 1);

  return (
    <section
      id="journal"
      className="relative z-10 border-b border-hairline bg-[#F4F1EA] px-4 py-20 text-[#121316] sm:px-8 lg:px-12 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px]">
        <EditorialReveal tier="medium" className="flex flex-col justify-between gap-6 border-b border-hairline pb-8 lg:flex-row lg:items-end">
          <div>
            <DocketLabel tone="brass-muted">
              07 // LEGAL JOURNAL &amp; EXPLAINERS
            </DocketLabel>
            <SplitTextReveal
              text="Statutory Briefings & Archive"
              italicWords={["Archive"]}
              italicClassName="italic text-brass-muted"
              className="mt-3 font-serif text-4xl font-normal tracking-[-0.03em] text-[#121316] sm:text-5xl"
            />
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#52545C]" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search topic (Bail, FIR...)"
                aria-label="Search legal journal"
                className="min-h-[40px] w-full border border-hairline bg-[#E8E3D6]/55 py-2 pl-9 pr-3 text-xs text-[#121316] outline-none focus:border-[#121316] sm:w-52"
              />
            </div>

            <div className="flex flex-wrap gap-1.5">
              {FILTER_TABS.map((tab) => {
                const active = activeTab === tab.value;
                return (
                  <button
                    key={tab.value}
                    type="button"
                    onClick={() => setActiveTab(tab.value)}
                    className={`docket-code cursor-pointer border px-3.5 py-2 text-[10px] transition-colors ${
                      active
                        ? "border-[#121316] bg-[#121316] text-[#F5F2EB]"
                        : "border-hairline bg-transparent text-[#52545C] hover:border-[#121316] hover:text-[#121316]"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>
        </EditorialReveal>

        {journalItems.length === 0 ? (
          <div className="py-12 text-center text-sm text-[#52545C]">
            No briefings match &ldquo;{searchTerm}&rdquo;.
          </div>
        ) : (
          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-10">
            <div className="space-y-8">
              {leftCol.map((item) => (
                <JournalCard
                  key={item.id}
                  item={item}
                  onSelect={setActiveItem}
                />
              ))}
            </div>
            <div className="space-y-8 md:pt-12">
              {rightCol.map((item) => (
                <JournalCard
                  key={item.id}
                  item={item}
                  onSelect={setActiveItem}
                />
              ))}
            </div>
          </div>
        )}
      </div>

      <JournalReader item={activeItem} onClose={() => setActiveItem(null)} />
    </section>
  );
}

function JournalCard({
  item,
  onSelect,
}: {
  item: AwarenessItem;
  onSelect: (item: AwarenessItem) => void;
}) {
  return (
    <article
      onClick={() => onSelect(item)}
      className="group glass-light flex cursor-pointer flex-col justify-between overflow-hidden transition-colors hover:border-[#121316]"
    >
      <div>
        <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-hairline bg-obsidian">
          <EditorialImage
            localSrc={item.localImage}
            fallbackSrc={item.fallbackImage}
            alt={item.title}
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover opacity-90 transition-transform duration-500 group-hover:scale-105"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian/80 via-obsidian/15 to-transparent" />
          <span className="docket-code glass-dark absolute left-3.5 top-3.5 px-2.5 py-1 text-[9px] text-brass">
            {item.badge}
          </span>

          {(item.format === "REEL" || item.format === "BROADCAST") && (
            <div className="absolute bottom-3.5 right-3.5 flex h-10 w-10 items-center justify-center rounded-full border border-brass bg-obsidian/85 text-brass transition-transform group-hover:scale-110">
              <Play className="h-3.5 w-3.5 translate-x-0.5" />
            </div>
          )}
        </div>

        <div className="p-6">
          <div className="flex items-center justify-between">
            <DocketLabel tone="brass-muted" className="text-[10px]">
              {item.channel}
            </DocketLabel>
            <DocketLabel tone="dark-muted" className="text-[10px]">
              {item.metaLabel}
            </DocketLabel>
          </div>

          <h3 className="mt-3 font-serif text-2xl font-normal leading-snug text-[#121316]">
            {item.title}
          </h3>

          <p className="mt-2.5 text-sm leading-relaxed text-[#52545C]">
            {item.excerpt}
          </p>
        </div>
      </div>

      <div className="mx-6 mb-6 flex items-center justify-between border-t border-hairline pt-4">
        <DocketLabel tone="dark-muted" className="text-[10px]">
          {item.category}
        </DocketLabel>
        <span className="docket-code inline-flex items-center gap-1.5 text-[10px] text-[#121316]">
          {item.format === "REEL" ? (
            <>
              Open Summary <Play className="h-3 w-3 text-brass-muted transition-transform duration-200 group-hover:translate-x-0.5" />
            </>
          ) : (
            <>
              Read Briefing{" "}
              <ArrowUpRight className="h-3.5 w-3.5 text-brass-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </>
          )}
        </span>
      </div>
    </article>
  );
}
