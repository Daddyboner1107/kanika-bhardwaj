"use client";

import { useState } from "react";
import { BciDisclaimerModal } from "@/components/BciDisclaimerModal";
import { LenisProvider } from "@/components/scrollytelling/LenisProvider";
import { FilmGrainOverlay } from "@/components/scrollytelling/FilmGrainOverlay";
import { AmbientOrbs } from "@/components/chamber/AmbientOrbs";
import { EditorialNavigation } from "@/components/layout/EditorialNavigation";
import { ChapterRail } from "@/components/layout/ChapterRail";
import { OpeningStatement } from "@/components/chapters/OpeningStatement";
import { VelocityMarquee } from "@/components/chamber/VelocityMarquee";
import { TheAdvocate } from "@/components/chapters/TheAdvocate";
import { Philosophy } from "@/components/chapters/Philosophy";
import { PracticeDossiers } from "@/components/chapters/PracticeDossiers";
import { LegalDocket } from "@/components/chapters/LegalDocket";
import { CourtroomMedia } from "@/components/chapters/CourtroomMedia";
import { LegalJournal } from "@/components/chapters/LegalJournal";
import { TheChamber } from "@/components/chapters/TheChamber";
import { ClosingStatement } from "@/components/chapters/ClosingStatement";
import { ConsultationDrawer } from "@/components/chamber/ConsultationDrawer";
import { CHAMBER_INFO } from "@/data/chamberInfo";

export function HomeClient() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [selectedMatter, setSelectedMatter] = useState<string | undefined>(
    undefined
  );
  const [selectedSubTopic, setSelectedSubTopic] = useState<string | undefined>(
    undefined
  );
  const [drawerSummary, setDrawerSummary] = useState<string | undefined>(
    undefined
  );

  const handleOpenDrawer = (matterTitle?: string, summary?: string) => {
    if (matterTitle) setSelectedMatter(matterTitle);
    if (summary !== undefined) setDrawerSummary(summary);
    setDrawerOpen(true);
  };

  const handleSelectMatter = (matterTitle: string, subTopic?: string) => {
    setSelectedMatter(matterTitle);
    setSelectedSubTopic(subTopic);
    setDrawerSummary(subTopic ? `Regarding: ${subTopic}. ` : "");
    setDrawerOpen(true);
  };

  return (
    <LenisProvider>
      <AmbientOrbs />
      <FilmGrainOverlay />
      <BciDisclaimerModal />
      <EditorialNavigation onOpenBrief={() => handleOpenDrawer()} />
      <ChapterRail />

      <main className="relative z-10 overflow-x-clip">
        <OpeningStatement onOpenDrawer={handleOpenDrawer} />
        <VelocityMarquee />
        <TheAdvocate />
        <Philosophy />
        <PracticeDossiers onSelectMatter={handleSelectMatter} />
        <LegalDocket onSelectStage={handleOpenDrawer} />
        <CourtroomMedia />
        <LegalJournal />
        <TheChamber />
      </main>

      <ClosingStatement
        preselectedMatter={selectedMatter}
        preselectedSubTopic={selectedSubTopic}
        onOpenDrawer={() => handleOpenDrawer()}
      />

      <ConsultationDrawer
        isOpen={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        preselectedMatter={selectedMatter}
        prefilledSummary={drawerSummary}
      />

      {/* Discreet WhatsApp Chamber Link (Consolidated Intake) */}
      <a
        href={CHAMBER_INFO.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp Chamber Desk"
        className="docket-code fixed bottom-5 right-5 z-40 glass-dark border-brass/60 bg-obsidian/90 px-4 py-2.5 text-[10px] text-brass shadow-xl transition-colors hover:bg-brass hover:text-obsidian"
      >
        WhatsApp Chamber
      </a>
    </LenisProvider>
  );
}
