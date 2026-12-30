"use client";

import { useEffect, useState } from "react";
import { BciDisclaimerModal } from "@/components/BciDisclaimerModal";
import { LenisProvider } from "@/components/scrollytelling/LenisProvider";
import { FilmGrainOverlay } from "@/components/scrollytelling/FilmGrainOverlay";
import { AmbientOrbs } from "@/components/chamber/AmbientOrbs";
import { TopProgressNav } from "@/components/chamber/TopProgressNav";
import { ActRailNav } from "@/components/chamber/ActRailNav";
import { ActOneTitleFolio } from "@/components/chamber/ActOneTitleFolio";
import { VelocityMarquee } from "@/components/chamber/VelocityMarquee";
import { ActTwoManifesto } from "@/components/chamber/ActTwoManifesto";
import { ActThreePracticeDossiers } from "@/components/chamber/ActThreePracticeDossiers";
import { ActFourFlowAndArchive } from "@/components/chamber/ActFourFlowAndArchive";
import { ActFiveConsultationFooter } from "@/components/chamber/ActFiveConsultationFooter";

export function HomeClient() {
  const [selectedMatter, setSelectedMatter] = useState<string | undefined>(
    undefined
  );
  const [selectedSubTopic, setSelectedSubTopic] = useState<string | undefined>(
    undefined
  );

  useEffect(() => {
    const onSituation = (e: Event) => {
      const custom = e as CustomEvent<{ matterTitle?: string }>;
      if (custom.detail?.matterTitle) {
        setSelectedMatter(custom.detail.matterTitle);
        setSelectedSubTopic(undefined);
      }
    };
    window.addEventListener("kb:select-situation", onSituation);
    return () => window.removeEventListener("kb:select-situation", onSituation);
  }, []);

  const handleSelectMatter = (matterTitle: string, subTopic?: string) => {
    setSelectedMatter(matterTitle);
    setSelectedSubTopic(subTopic);
  };

  return (
    <LenisProvider>
      <AmbientOrbs />
      <FilmGrainOverlay />
      <BciDisclaimerModal />
      <TopProgressNav />
      <ActRailNav />

      <main className="relative z-10">
        <ActOneTitleFolio />
        <VelocityMarquee />
        <ActTwoManifesto />
        <ActThreePracticeDossiers onSelectMatter={handleSelectMatter} />
        <ActFourFlowAndArchive />
      </main>

      <ActFiveConsultationFooter
        preselectedMatter={selectedMatter}
        preselectedSubTopic={selectedSubTopic}
      />

      {/* Floating Chamber WhatsApp Pill */}
      <a
        href="https://wa.me/919891700072"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp the Chamber"
        className="docket-code fixed bottom-5 right-5 z-40 glass-dark border-brass/60 bg-obsidian/85 px-4 py-2.5 text-[10px] text-brass shadow-xl transition-colors hover:bg-brass hover:text-obsidian"
      >
        WhatsApp Chamber
      </a>
    </LenisProvider>
  );
}
