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
import { ProcessRailSection } from "@/components/chamber/ProcessRailSection";
import { ActFourFlowAndArchive } from "@/components/chamber/ActFourFlowAndArchive";
import { ActFiveConsultationFooter } from "@/components/chamber/ActFiveConsultationFooter";
import { ConsultationDrawer } from "@/components/chamber/ConsultationDrawer";
import { FloatingTriageWidget } from "@/components/chamber/FloatingTriageWidget";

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
      <TopProgressNav />
      <ActRailNav />

      <main className="relative z-10">
        <ActOneTitleFolio onOpenDrawer={handleOpenDrawer} />
        <VelocityMarquee />
        <ActTwoManifesto onOpenDrawer={handleOpenDrawer} />
        <ActThreePracticeDossiers onSelectMatter={handleSelectMatter} />
        <ProcessRailSection />
        <ActFourFlowAndArchive />
      </main>

      <ActFiveConsultationFooter
        preselectedMatter={selectedMatter}
        preselectedSubTopic={selectedSubTopic}
      />

      <ConsultationDrawer
        isOpen={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        preselectedMatter={selectedMatter}
        prefilledSummary={drawerSummary}
      />

      <FloatingTriageWidget />
    </LenisProvider>
  );
}
