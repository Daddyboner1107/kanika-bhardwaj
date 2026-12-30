"use client";

import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, BookOpen, Landmark, X } from "lucide-react";
import type { PracticeArea } from "@/data/practice";
import { DocketLabel } from "@/components/ui/DocketLabel";
import { EditorialButton } from "@/components/ui/EditorialButton";
import { useScrollLock } from "@/components/motion/useScrollLock";

interface CaseBriefDrawerProps {
  area: PracticeArea | null;
  onClose: () => void;
  onRequestBrief: (matterTitle: string) => void;
}

export function CaseBriefDrawer({
  area,
  onClose,
  onRequestBrief,
}: CaseBriefDrawerProps) {
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  useScrollLock(Boolean(area));

  useEffect(() => {
    if (!area) return;
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [area, onClose]);

  return (
    <AnimatePresence>
      {area && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`${area.title} Case Brief`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[82] flex justify-end bg-[rgba(8,9,11,0.8)] backdrop-blur-xl"
        >
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="flex h-full w-full max-w-xl flex-col justify-between overflow-y-auto border-l border-brass/35 bg-[#F4F1EA] p-7 text-[#121316] shadow-2xl sm:p-10"
          >
            <div>
              <div className="flex items-center justify-between border-b border-hairline pb-5">
                <DocketLabel tone="brass-muted">
                  DOCKET {area.index} · {area.roman}
                </DocketLabel>
                <button
                  ref={closeBtnRef}
                  type="button"
                  aria-label="Close case brief"
                  onClick={onClose}
                  className="inline-flex h-10 w-10 cursor-pointer items-center justify-center border border-hairline text-[#121316] transition-colors hover:border-[#121316]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <h3 className="mt-7 font-serif text-4xl font-normal tracking-[-0.03em] text-[#121316]">
                {area.title}
              </h3>
              <p className="mt-2 font-serif text-lg italic text-brass-muted">
                &ldquo;{area.aphorism}&rdquo;
              </p>

              <p className="mt-4 text-sm leading-relaxed text-[#52545C]">
                {area.overview}
              </p>

              <div className="mt-6 border border-hairline bg-[#E8E3D6]/75 p-5">
                <div className="flex items-center gap-2">
                  <Landmark className="h-3.5 w-3.5 text-brass-muted" />
                  <DocketLabel tone="brass-muted">
                    Forums &amp; Courts
                  </DocketLabel>
                </div>
                <ul className="mt-3 space-y-1.5 text-sm text-[#121316]">
                  {area.forums.map((forum) => (
                    <li key={forum}>— {forum}</li>
                  ))}
                </ul>
              </div>

              <div className="mt-6">
                <div className="flex items-center gap-2">
                  <BookOpen className="h-3.5 w-3.5 text-brass-muted" />
                  <DocketLabel tone="dark-muted">Statutory Scope</DocketLabel>
                </div>
                <ul className="mt-3 space-y-2">
                  {area.keyMatters.map((matter) => (
                    <li
                      key={matter}
                      className="flex items-start gap-3 border-b border-hairline pb-2 text-sm text-[#121316]"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-brass" />
                      <span>{matter}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <p className="mt-6 border-l-2 border-brass pl-3.5 text-xs leading-relaxed text-[#52545C]">
                {area.approach}
              </p>
            </div>

            <div className="mt-8 border-t border-hairline pt-6">
              <EditorialButton
                variant="primary-light"
                className="w-full"
                onClick={() => onRequestBrief(area.title)}
              >
                <span>Request Brief for {area.shortTitle}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </EditorialButton>
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
