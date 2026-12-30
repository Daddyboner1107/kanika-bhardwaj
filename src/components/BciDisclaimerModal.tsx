"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useScrollLock } from "@/components/motion/useScrollLock";

const STORAGE_KEY = "kb_bci_disclaimer_v1";

export function BciDisclaimerModal() {
  const [isOpen, setIsOpen] = useState(false);
  const agreeBtnRef = useRef<HTMLButtonElement | null>(null);

  useScrollLock(isOpen);

  useEffect(() => {
    try {
      const accepted = window.localStorage.getItem(STORAGE_KEY);
      if (!accepted) {
        setIsOpen(true);
      }
    } catch {
      setIsOpen(true);
    }

    const handleReopen = () => setIsOpen(true);
    window.addEventListener("kb:open-bci-modal", handleReopen);
    return () => window.removeEventListener("kb:open-bci-modal", handleReopen);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    agreeBtnRef.current?.focus();
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        handleAgree();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  const handleAgree = () => {
    try {
      window.localStorage.setItem(STORAGE_KEY, new Date().toISOString());
    } catch {
      // Ignore storage restrictions
    }
    setIsOpen(false);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="bci-gate-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-[rgba(8,9,11,0.84)] px-6 py-10 text-[#F5F2EB] backdrop-blur-xl"
        >
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="glass-dark w-full max-w-xl bg-[#0E1014]/90 p-8 sm:p-10"
          >
            <p className="docket-code text-brass">
              Bar Council of India · Rule 36 Disclosure
            </p>

            <h2
              id="bci-gate-title"
              className="mt-4 font-serif text-3xl font-normal tracking-[-0.03em] text-[#F5F2EB] sm:text-4xl"
            >
              Chambers of Advocate Kanika Bhardwaj
            </h2>

            <p className="mt-5 text-sm leading-relaxed text-[#F5F2EB]/80">
              Under the rules of the Bar Council of India, advocates are
              prohibited from soliciting work or advertising. By proceeding, you
              acknowledge that you are seeking informational and educational
              details of your own accord without solicitation, and that no
              advocate-client relationship is formed by viewing this website.
            </p>

            <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-hairline-dark pt-6 sm:flex-row sm:items-center">
              <span className="docket-code text-[10px] text-[#F5F2EB]/55">
                High Court of Delhi · District Courts
              </span>
              <button
                ref={agreeBtnRef}
                type="button"
                onClick={handleAgree}
                className="docket-code cursor-pointer border border-brass bg-brass px-7 py-3 text-obsidian transition-colors hover:bg-[#F5F2EB]"
              >
                Acknowledge &amp; Enter
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
