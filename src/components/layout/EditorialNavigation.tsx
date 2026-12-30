"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { CHAMBER_CHAPTERS } from "@/data/navigation";
import { CHAMBER_INFO } from "@/data/chamberInfo";
import { ScrollProgress } from "@/components/layout/ScrollProgress";
import { useScrollLock } from "@/components/motion/useScrollLock";

interface EditorialNavigationProps {
  onOpenBrief: () => void;
}

export function EditorialNavigation({ onOpenBrief }: EditorialNavigationProps) {
  const [activeNum, setActiveNum] = useState("01");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const menuBtnRef = useRef<HTMLButtonElement | null>(null);
  useScrollLock(mobileMenuOpen);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const match = CHAMBER_CHAPTERS.find(
              (ch) => ch.id === entry.target.id
            );
            if (match) setActiveNum(match.num);
          }
        }
      },
      { rootMargin: "-38% 0px -48% 0px", threshold: 0.01 }
    );

    const observedIds = new Set<string>();
    CHAMBER_CHAPTERS.forEach((ch) => {
      if (!observedIds.has(ch.id)) {
        const el = document.getElementById(ch.id);
        if (el) {
          observer.observe(el);
          observedIds.add(ch.id);
        }
      }
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileMenuOpen(false);
        menuBtnRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileMenuOpen]);

  const scrollToChapter = (id: string) => {
    setMobileMenuOpen(false);
    window.dispatchEvent(
      new CustomEvent("kb:scroll-to", { detail: { target: `#${id}` } })
    );
  };

  return (
    <>
      <ScrollProgress />
      <header className="fixed left-0 right-0 top-[2px] z-40 border-b border-hairline-dark bg-[#0A0B0D]/90 backdrop-blur-xl">
        <div className="mx-auto flex h-14 max-w-[1440px] items-center justify-between px-4 sm:px-8 lg:px-12">
          {/* KB Monogram & Identity */}
          <Link
            href="/"
            className="flex items-center gap-3"
            aria-label="Advocate Kanika Bhardwaj Home"
          >
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-brass/75 font-serif text-xs italic text-brass">
              KB
            </span>
            <span className="docket-code text-[10px] tracking-[0.18em] text-[#F5F2EB] sm:text-[11px]">
              KANIKA BHARDWAJ{" "}
              <span className="hidden text-brass sm:inline">/</span>{" "}
              <span className="hidden text-[#F5F2EB]/70 sm:inline">CHAMBER</span>
            </span>
          </Link>

          {/* Desktop 01-09 Chapter Index */}
          <nav
            aria-label="Chapter Index"
            className="hidden items-center gap-4 lg:flex"
          >
            {CHAMBER_CHAPTERS.map((ch) => {
              const isActive = activeNum === ch.num;
              return (
                <button
                  key={ch.num}
                  type="button"
                  onClick={() => scrollToChapter(ch.id)}
                  aria-label={`Chapter ${ch.num}: ${ch.label}`}
                  className={`docket-code cursor-pointer px-1 py-1 text-[10px] transition-colors ${
                    isActive
                      ? "text-brass underline decoration-brass underline-offset-4"
                      : "text-[#F5F2EB]/60 hover:text-[#F5F2EB]"
                  }`}
                >
                  {ch.num}
                </button>
              );
            })}
          </nav>

          {/* Right Actions: Admin CRM, Request Brief & Mobile Menu */}
          <div className="flex items-center gap-3 sm:gap-4">
            <Link
              href="/admin"
              className="docket-code hidden text-[10px] text-[#F5F2EB]/65 transition-colors hover:text-brass md:inline"
            >
              CRM
            </Link>

            <button
              type="button"
              onClick={onOpenBrief}
              className="docket-code min-h-[36px] cursor-pointer border border-brass/70 bg-brass/15 px-3.5 py-1.5 text-[10px] text-brass transition-colors hover:bg-brass hover:text-obsidian"
            >
              Request Brief
            </button>

            <button
              ref={menuBtnRef}
              type="button"
              aria-label="Open chapter menu"
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen(true)}
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center border border-hairline-dark text-[#F5F2EB] transition-colors hover:border-brass hover:text-brass lg:hidden"
            >
              <Menu className="h-4 w-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Accessible Full-Screen Mobile Chapter Index */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Chamber Chapter Index"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-[88] flex flex-col justify-between overflow-y-auto bg-obsidian px-6 py-8 text-[#F5F2EB]"
          >
            <div>
              <div className="flex items-center justify-between border-b border-hairline-dark pb-4">
                <span className="docket-code text-brass">
                  CHAMBER INDEX · 01–09
                </span>
                <button
                  ref={closeBtnRef}
                  type="button"
                  aria-label="Close chapter menu"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    menuBtnRef.current?.focus();
                  }}
                  className="inline-flex h-10 w-10 cursor-pointer items-center justify-center border border-hairline-dark text-[#F5F2EB] hover:border-brass hover:text-brass"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="mt-6 divide-y divide-hairline-dark">
                {CHAMBER_CHAPTERS.map((ch, idx) => (
                  <motion.button
                    key={ch.num}
                    type="button"
                    initial={{ opacity: 0.85, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: 0.35,
                      delay: 0.04 + idx * 0.03,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    onClick={() => scrollToChapter(ch.id)}
                    className="flex w-full cursor-pointer items-baseline justify-between py-3.5 text-left transition-colors hover:text-brass"
                  >
                    <span className="font-serif text-2xl font-normal">
                      {ch.label}
                    </span>
                    <span className="docket-code text-[10px] text-brass">
                      {ch.num}
                    </span>
                  </motion.button>
                ))}
              </div>
            </div>

            <div className="mt-8 space-y-4 border-t border-hairline-dark pt-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <a
                  href={CHAMBER_INFO.phoneHref}
                  className="docket-code text-xs text-brass"
                >
                  {CHAMBER_INFO.phoneDisplay}
                </a>
                <Link
                  href="/admin"
                  onClick={() => setMobileMenuOpen(false)}
                  className="docket-code text-xs text-[#F5F2EB]/70 underline underline-offset-4"
                >
                  Chamber CRM
                </Link>
              </div>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenBrief();
                }}
                className="docket-code w-full cursor-pointer bg-brass py-3.5 text-center text-obsidian"
              >
                Request Case Brief
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
