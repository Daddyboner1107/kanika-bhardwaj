export interface ChamberChapterNav {
  id: string;
  num: string;
  label: string;
  railLabel: string;
}

export const CHAMBER_CHAPTERS: ChamberChapterNav[] = [
  { id: "opening", num: "01", label: "Opening", railLabel: "OPENING" },
  { id: "advocate", num: "02", label: "Advocate", railLabel: "ADVOCATE" },
  { id: "philosophy", num: "03", label: "Philosophy", railLabel: "PHILOSOPHY" },
  { id: "practice", num: "04", label: "Dossiers", railLabel: "DOSSIERS" },
  { id: "docket", num: "05", label: "Docket", railLabel: "DOCKET" },
  { id: "media", num: "06", label: "Media", railLabel: "MEDIA" },
  { id: "journal", num: "07", label: "Journal", railLabel: "JOURNAL" },
  { id: "chamber", num: "08", label: "Chamber", railLabel: "CHAMBER" },
  { id: "closing", num: "09", label: "Closing", railLabel: "CLOSING" },
];

export const HERO_QUICK_CHIPS = [
  { label: "Matrimonial / Family", matter: "Matrimonial & Family Law" },
  { label: "Bail / FIR / Criminal", matter: "Criminal Defence & Bail [BNSS]" },
  { label: "Property / Civil", matter: "Civil & Property Disputes" },
  { label: "Notice / Contract", matter: "Advisory & Corporate" },
];
