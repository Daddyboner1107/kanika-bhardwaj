"use client";

import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import type { AwarenessItem } from "@/data/media";
import { DocketLabel } from "@/components/ui/DocketLabel";
import { useScrollLock } from "@/components/motion/useScrollLock";

interface JournalReaderProps {
  item: AwarenessItem | null;
  onClose: () => void;
}

export function JournalReader({ item, onClose }: JournalReaderProps) {
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  useScrollLock(Boolean(item));

  useEffect(() => {
    if (!item) return;
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [item, onClose]);

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={item.title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[84] flex items-center justify-center bg-[rgba(8,9,11,0.82)] p-4 backdrop-blur-xl"
        >
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto border border-brass/40 bg-[#0E1014] p-7 text-[#F5F2EB] shadow-2xl sm:p-10"
          >
            <div className="flex items-center justify-between border-b border-hairline-dark pb-4">
              <DocketLabel className="text-[10px]">
                {item.channel} · {item.category}
              </DocketLabel>
              <button
                ref={closeBtnRef}
                type="button"
                aria-label="Close briefing"
                onClick={onClose}
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center border border-hairline-dark text-[#F5F2EB]/75 transition-colors hover:border-brass hover:text-[#F5F2EB]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <h3 className="mt-6 font-serif text-3xl font-normal leading-tight text-[#F5F2EB] sm:text-4xl">
              {item.title}
            </h3>

            <p className="docket-code mt-3 text-[10px] text-[#F5F2EB]/55">
              {item.metaLabel} · Public Legal Literacy
            </p>

            <div className="mt-6 space-y-4 text-sm leading-relaxed text-[#F5F2EB]/85 sm:text-base">
              {item.content.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>

            <div className="mt-7 border-t border-hairline-dark pt-6">
              <DocketLabel className="text-[10px]">
                Key Statutory Notes
              </DocketLabel>
              <ul className="mt-3 space-y-2.5">
                {item.keyTakeaways.map((point) => (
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

            <div className="mt-7 border-t border-hairline-dark pt-5 text-xs text-[#F5F2EB]/60">
              Disclaimer: Published strictly for general legal awareness and
              education; does not constitute personalised legal advice.
            </div>

            {item.externalUrl && (
              <div className="mt-6">
                <a
                  href={item.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="docket-code inline-flex items-center gap-2 border border-brass/70 px-6 py-3 text-brass transition-colors hover:bg-brass hover:text-obsidian"
                >
                  <span>Visit Official Channel</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
