"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Play, Search, Tv, X } from "lucide-react";
import {
  AWARENESS_ITEMS,
  CHAMBER_FAQS,
  MATTER_DISTRIBUTION,
  WORKFLOW_STAGES,
  type AwarenessItem,
} from "@/data/chamberData";
import { EditorialImage } from "@/components/chamber/EditorialImage";

type FilterTab = "ALL" | AwarenessItem["format"];

const FILTER_TABS: Array<{ label: string; value: FilterTab }> = [
  { label: "All", value: "ALL" },
  { label: "Reels", value: "REEL" },
  { label: "Briefings", value: "ARTICLE" },
  { label: "Broadcast", value: "BROADCAST" },
];

export function ActFourFlowAndArchive() {
  const [activeSegIdx, setActiveSegIdx] = useState(0);
  const [activeStageIdx, setActiveStageIdx] = useState(0);
  const [activeTab, setActiveTab] = useState<FilterTab>("ALL");
  const [searchTerm, setSearchTerm] = useState("");
  const [activeItem, setActiveItem] = useState<AwarenessItem | null>(null);

  useEffect(() => {
    if (!activeItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveItem(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeItem]);

  const activeSeg = MATTER_DISTRIBUTION[activeSegIdx];
  const activeStage = WORKFLOW_STAGES[activeStageIdx];

  const radius = 56;
  const circumference = 2 * Math.PI * radius;
  let cumulativePct = 0;

  const broadcastFeature = AWARENESS_ITEMS.find(
    (item) => item.format === "BROADCAST"
  );

  const filtered = AWARENESS_ITEMS.filter((item) => {
    const matchesTab = activeTab === "ALL" || item.format === activeTab;
    const q = searchTerm.trim().toLowerCase();
    const matchesQuery =
      !q ||
      item.title.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q) ||
      item.excerpt.toLowerCase().includes(q);
    return matchesTab && matchesQuery;
  });

  // In ALL view, show broadcast in the hero Feature Block and the rest in the 2-column staggered grid
  const gridItems =
    activeTab === "ALL" && !searchTerm.trim() && broadcastFeature
      ? filtered.filter((i) => i.id !== broadcastFeature.id)
      : filtered;

  const leftColItems = gridItems.filter((_, idx) => idx % 2 === 0);
  const rightColItems = gridItems.filter((_, idx) => idx % 2 === 1);

  return (
    <section
      id="act-4"
      className="relative z-10 border-b border-hairline bg-[#F4F1EA] px-4 py-20 text-[#121316] sm:px-8 lg:px-12 lg:py-24"
    >
      <div className="mx-auto max-w-[1440px]">
        {/* Part A: Legal Flow & Matter Distribution Visualization */}
        <div className="mb-12 flex flex-col justify-between gap-4 border-b border-hairline pb-7 md:flex-row md:items-end">
          <div>
            <p className="docket-code text-brass-muted">
              ACT IV // Legal Flow &amp; Media Archive
            </p>
            <h2 className="mt-3 font-serif text-4xl font-normal tracking-[-0.03em] text-[#121316] sm:text-5xl">
              Chamber Workflow &amp; Public Awareness
            </h2>
          </div>
          <p className="docket-code text-[10px] text-[#52545C]">
            ILLUSTRATIVE WORKFLOW · BCI RULE 36 COMPLIANT
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Interactive SVG Matter-Type Distribution */}
          <div className="glass-light p-6 sm:p-8 lg:col-span-6">
            <div className="flex items-center justify-between border-b border-hairline pb-4">
              <span className="docket-code text-brass-muted">
                01 / Illustrative Matter Distribution
              </span>
              <span className="docket-code text-[10px] text-[#52545C]">
                CLICK TO INSPECT
              </span>
            </div>

            <div className="mt-7 grid grid-cols-1 items-center gap-8 sm:grid-cols-12">
              <div className="relative mx-auto h-44 w-44 sm:col-span-5">
                <svg className="h-full w-full -rotate-90" viewBox="0 0 150 150">
                  {MATTER_DISTRIBUTION.map((seg, idx) => {
                    const segLen = (seg.pct / 100) * circumference;
                    const offset = -(cumulativePct / 100) * circumference;
                    cumulativePct += seg.pct;
                    const isSelected = idx === activeSegIdx;

                    return (
                      <circle
                        key={seg.id}
                        cx="75"
                        cy="75"
                        r={radius}
                        fill="none"
                        stroke={seg.color}
                        strokeWidth={isSelected ? 18 : 13}
                        strokeDasharray={`${segLen} ${circumference - segLen}`}
                        strokeDashoffset={offset}
                        onClick={() => setActiveSegIdx(idx)}
                        className="cursor-pointer transition-all duration-300"
                      />
                    );
                  })}
                </svg>
                <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
                  <span className="font-serif text-3xl font-medium text-[#121316]">
                    {activeSeg.pct}%
                  </span>
                  <span className="docket-code text-[9px] text-[#52545C]">
                    SHARE
                  </span>
                </div>
              </div>

              <div className="space-y-2.5 sm:col-span-7">
                {MATTER_DISTRIBUTION.map((seg, idx) => {
                  const selected = idx === activeSegIdx;
                  return (
                    <button
                      key={seg.id}
                      type="button"
                      onClick={() => setActiveSegIdx(idx)}
                      className={`flex w-full cursor-pointer items-center justify-between border px-3.5 py-2.5 text-left transition-colors ${
                        selected
                          ? "border-[#121316] bg-[#121316] text-[#F5F2EB]"
                          : "border-hairline bg-[#F4F1EA]/70 text-[#121316] hover:border-brass"
                      }`}
                    >
                      <span className="flex items-center gap-2.5 text-xs font-medium">
                        <span
                          className="h-2.5 w-2.5 shrink-0"
                          style={{ backgroundColor: seg.color }}
                        />
                        {seg.label}
                      </span>
                      <span
                        className={`docket-code text-[10px] ${
                          selected ? "text-brass" : "text-[#52545C]"
                        }`}
                      >
                        {seg.pct}%
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-6 border-t border-hairline pt-4">
              <p className="docket-code text-[10px] text-brass-muted">
                {activeSeg.forums}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#52545C]">
                {activeSeg.note}
              </p>
            </div>
          </div>

          {/* Interactive Consultation-to-Brief Stages */}
          <div className="glass-light flex flex-col justify-between p-6 sm:p-8 lg:col-span-6">
            <div>
              <div className="flex items-center justify-between border-b border-hairline pb-4">
                <span className="docket-code text-brass-muted">
                  02 / Consultation-to-Brief Stages
                </span>
                <span className="docket-code text-[10px] text-[#52545C]">
                  STAGE {activeStage.step}
                </span>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {WORKFLOW_STAGES.map((node, idx) => {
                  const selected = idx === activeStageIdx;
                  return (
                    <button
                      key={node.step}
                      type="button"
                      onClick={() => setActiveStageIdx(idx)}
                      className={`cursor-pointer border p-4 text-left transition-colors ${
                        selected
                          ? "border-[#121316] bg-[#121316] text-[#F5F2EB]"
                          : "border-hairline bg-[#F4F1EA]/70 text-[#121316] hover:border-brass"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span
                          className={`docket-code text-[10px] ${
                            selected ? "text-brass" : "text-brass-muted"
                          }`}
                        >
                          STAGE {node.step}
                        </span>
                        <ArrowRight
                          className={`h-3 w-3 ${
                            selected ? "text-brass" : "text-[#52545C]"
                          }`}
                        />
                      </div>
                      <p className="mt-2 font-serif text-xl font-medium">
                        {node.title}
                      </p>
                      <p
                        className={`docket-code mt-1 text-[9px] ${
                          selected ? "text-[#F5F2EB]/70" : "text-[#52545C]"
                        }`}
                      >
                        {node.sla}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-6 border-l-2 border-brass bg-[#E8E3D6]/70 p-4">
              <p className="docket-code text-[10px] text-brass-muted">
                Protocol · {activeStage.title} ({activeStage.sla})
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-[#121316]">
                {activeStage.desc}
              </p>
            </div>
          </div>
        </div>

        {/* Part B: DD National Broadcast Feature Block (/assets/broadcast.jpg) */}
        {broadcastFeature && (
          <div className="mt-16 border-t border-hairline pt-12">
            <article
              onClick={() => setActiveItem(broadcastFeature)}
              className="group glass-light grid cursor-pointer grid-cols-1 overflow-hidden transition-colors hover:border-[#121316] lg:grid-cols-12"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-obsidian lg:col-span-6 lg:aspect-auto lg:min-h-[340px]">
                <EditorialImage
                  localSrc={broadcastFeature.localImage}
                  fallbackSrc={broadcastFeature.fallbackImage}
                  alt={broadcastFeature.title}
                  className="h-full w-full object-cover opacity-90 transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian/80 via-obsidian/20 to-transparent" />
                <div className="glass-dark absolute left-4 top-4 inline-flex items-center gap-2 px-3 py-1.5">
                  <Tv className="h-3.5 w-3.5 text-brass" />
                  <span className="docket-code text-[9px] text-brass">
                    DD NATIONAL BROADCAST &amp; PUBLIC AWARENESS
                  </span>
                </div>
                <div className="absolute bottom-4 right-4 flex h-12 w-12 items-center justify-center rounded-full border border-brass bg-obsidian/80 text-brass transition-transform group-hover:scale-110">
                  <Play className="h-4 w-4 translate-x-0.5" />
                </div>
              </div>

              <div className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-6">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="docket-code text-[10px] text-brass-muted">
                      {broadcastFeature.channel}
                    </span>
                    <span className="docket-code text-[10px] text-[#52545C]">
                      {broadcastFeature.duration}
                    </span>
                  </div>

                  <h3 className="mt-4 font-serif text-3xl font-normal leading-tight tracking-[-0.03em] text-[#121316] sm:text-4xl">
                    {broadcastFeature.title}
                  </h3>

                  <p className="mt-4 text-sm leading-relaxed text-[#52545C] sm:text-base">
                    {broadcastFeature.excerpt}
                  </p>
                </div>

                <div className="mt-8 flex items-center justify-between border-t border-hairline pt-5">
                  <span className="docket-code text-[10px] text-[#52545C]">
                    {broadcastFeature.publishedDate} · {broadcastFeature.category}
                  </span>
                  <span className="docket-code inline-flex items-center gap-2 text-[10px] text-[#121316]">
                    Open Broadcast Notes{" "}
                    <ArrowUpRight className="h-3.5 w-3.5 text-brass-muted" />
                  </span>
                </div>
              </div>
            </article>
          </div>
        )}

        {/* Part C: 2-Column Staggered Media & Reels Archive */}
        <div className="mt-16 border-t border-hairline pt-12">
          <div className="flex flex-col justify-between gap-6 pb-8 lg:flex-row lg:items-end">
            <div>
              <p className="docket-code text-brass-muted">
                @advocate.kanika · Reels &amp; Legal Explainers
              </p>
              <h3 className="mt-2 font-serif text-3xl font-normal tracking-[-0.03em] text-[#121316] sm:text-4xl">
                Media &amp; Legal Briefings Archive
              </h3>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#52545C]" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search topic (Bail, FIR...)"
                  className="w-full border border-hairline bg-[#E8E3D6]/50 py-2 pl-9 pr-3 text-xs text-[#121316] outline-none focus:border-[#121316] sm:w-52"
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
          </div>

          {gridItems.length === 0 ? (
            <div className="py-12 text-center text-sm text-[#52545C]">
              No briefings or reels match &ldquo;{searchTerm}&rdquo;.
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-10">
              {/* Left Column */}
              <div className="space-y-8">
                {leftColItems.map((item) => (
                  <ArchiveCard
                    key={item.id}
                    item={item}
                    onSelect={setActiveItem}
                  />
                ))}
              </div>

              {/* Right Staggered Column */}
              <div className="space-y-8 md:pt-12">
                {rightColItems.map((item) => (
                  <ArchiveCard
                    key={item.id}
                    item={item}
                    onSelect={setActiveItem}
                  />
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Part D: Chamber FAQ Accordion (Matches FAQPage JSON-LD) */}
        <div className="mt-16 border-t border-hairline pt-12">
          <p className="docket-code text-brass-muted">
            Chamber Protocol · Frequently Asked Questions
          </p>
          <div className="mt-6 divide-y divide-hairline border-y border-hairline">
            {CHAMBER_FAQS.map((faq) => (
              <details key={faq.question} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-serif text-2xl font-normal text-[#121316]">
                  <span>{faq.question}</span>
                  <span className="font-mono text-lg text-brass-muted transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#52545C]">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </div>

      {/* High-Contrast Reader Modal */}
      <AnimatePresence>
        {activeItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveItem(null)}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-[rgba(8,9,11,0.78)] p-4 backdrop-blur-xl"
          >
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[90vh] w-full max-w-2xl overflow-y-auto border border-brass/40 bg-[#0E1014] p-7 text-[#F5F2EB] shadow-2xl sm:p-10"
            >
              <div className="flex items-center justify-between border-b border-hairline-dark pb-4">
                <span className="docket-code text-brass">
                  {activeItem.channel} · {activeItem.category}
                </span>
                <button
                  type="button"
                  aria-label="Close record"
                  onClick={() => setActiveItem(null)}
                  className="inline-flex h-8 w-8 cursor-pointer items-center justify-center border border-hairline-dark text-[#F5F2EB]/75 hover:border-brass hover:text-[#F5F2EB]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <h3 className="mt-6 font-serif text-3xl font-normal leading-tight text-[#F5F2EB] sm:text-4xl">
                {activeItem.title}
              </h3>

              <p className="docket-code mt-3 text-[10px] text-[#F5F2EB]/55">
                {activeItem.publishedDate} · {activeItem.duration}
              </p>

              <div className="mt-6 space-y-4 text-sm leading-relaxed text-[#F5F2EB]/85">
                {activeItem.content.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>

              <div className="mt-7 border-t border-hairline-dark pt-6">
                <p className="docket-code text-brass">Key Statutory Notes</p>
                <ul className="mt-3 space-y-2.5">
                  {activeItem.keyTakeaways.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-sm text-[#F5F2EB]/85"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-brass" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 border-t border-hairline-dark pt-6">
                <a
                  href={activeItem.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="docket-code inline-flex items-center gap-2 border border-brass/70 px-6 py-3 text-brass transition-colors hover:bg-brass hover:text-obsidian"
                >
                  <span>Open on @advocate.kanika</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

function ArchiveCard({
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
            className="h-full w-full object-cover opacity-90 transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-obsidian/80 via-obsidian/15 to-transparent" />
          <span className="docket-code glass-dark absolute left-3.5 top-3.5 px-2.5 py-1 text-[9px] text-brass">
            {item.badge}
          </span>

          {(item.format === "REEL" || item.format === "BROADCAST") && (
            <div className="absolute bottom-3.5 right-3.5 flex h-10 w-10 items-center justify-center rounded-full border border-brass bg-obsidian/80 text-brass transition-transform group-hover:scale-110">
              <Play className="h-3.5 w-3.5 translate-x-0.5" />
            </div>
          )}
        </div>

        <div className="p-6">
          <div className="flex items-center justify-between">
            <span className="docket-code text-[10px] text-brass-muted">
              {item.channel}
            </span>
            <span className="docket-code text-[10px] text-[#52545C]">
              {item.publishedDate}
            </span>
          </div>

          <h4 className="mt-3 font-serif text-2xl font-normal leading-snug text-[#121316]">
            {item.title}
          </h4>

          <p className="mt-2.5 text-sm leading-relaxed text-[#52545C]">
            {item.excerpt}
          </p>
        </div>
      </div>

      <div className="mx-6 mb-6 flex items-center justify-between border-t border-hairline pt-4">
        <span className="docket-code text-[10px] text-[#52545C]">
          {item.category} · {item.duration}
        </span>
        <span className="docket-code inline-flex items-center gap-1.5 text-[10px] text-[#121316]">
          {item.format === "REEL" ? (
            <>
              Preview Reel <Play className="h-3 w-3 text-brass-muted" />
            </>
          ) : (
            <>
              Read Briefing{" "}
              <ArrowUpRight className="h-3.5 w-3.5 text-brass-muted" />
            </>
          )}
        </span>
      </div>
    </article>
  );
}
