"use client";

import { useState } from "react";
import { BciDisclaimerModal } from "@/components/BciDisclaimerModal";
import { LenisProvider } from "@/components/scrollytelling/LenisProvider";
import { FilmGrainOverlay } from "@/components/scrollytelling/FilmGrainOverlay";
import { AmbientOrbs } from "@/components/chamber/AmbientOrbs";
import { TopProgressNav } from "@/components/chamber/TopProgressNav";
import { ActRailNav } from "@/components/chamber/ActRailNav";
import { ActOneTitleFolio } from "@/components/chamber/ActOneTitleFolio";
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
        <ActTwoManifesto />
        <ActThreePracticeDossiers onSelectMatter={handleSelectMatter} />
        <ActFourFlowAndArchive />
      </main>

      <ActFiveConsultationFooter
        preselectedMatter={selectedMatter}
        preselectedSubTopic={selectedSubTopic}
      />
    </LenisProvider>
  );
}
