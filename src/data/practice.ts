export interface ProcedureStep {
  step: string;
  label: string;
  detail: string;
}

export interface PracticeArea {
  id: string;
  index: string;
  roman: string;
  title: string;
  shortTitle: string;
  aphorism: string;
  tagline: string;
  localImage: string;
  fallbackImage: string;
  forums: string[];
  overview: string;
  keyMatters: string[];
  approach: string;
  procedureSteps: ProcedureStep[];
}

export const PRACTICE_AREAS: PracticeArea[] = [
  {
    id: "matrimonial-family",
    index: "01",
    roman: "I",
    title: "Matrimonial & Family Law",
    shortTitle: "Matrimonial & Family",
    aphorism: "Dignity is also a strategy.",
    tagline:
      "Dignified, strategic advocacy in sensitive domestic, custody, and matrimonial proceedings.",
    localImage: "/assets/chamber.webp",
    fallbackImage:
      "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=1000&q=80",
    forums: [
      "Family Courts (Saket, Patiala House, Tis Hazari, Rohini)",
      "High Court of Delhi",
    ],
    overview:
      "Matrimonial litigation demands both legal precision and emotional composure. The Chamber represents clients across contested and mutual-consent proceedings, prioritizing child welfare, financial security, and discreet pre-litigation mediation wherever viable.",
    keyMatters: [
      "Mutual Consent & Contested Divorce (HMA / Special Marriage Act)",
      "Interim & Permanent Maintenance (Sec. 144 BNSS / HMA Sec. 24)",
      "Protection of Women from Domestic Violence Act (DV Act)",
      "Child Custody, Visitation & Stridhan Recovery",
    ],
    approach:
      "Every brief begins with a confidential case-mapping session to evaluate documentary evidence, mediation readiness, and interim relief timelines.",
    procedureSteps: [
      {
        step: "01",
        label: "Notice",
        detail:
          "Pre-litigation settlement audit, stridhan inventory, and CAW / mediation readiness.",
      },
      {
        step: "02",
        label: "Filing",
        detail:
          "Drafting HMA, PWDVA, or custody petitions with complete income & asset affidavits.",
      },
      {
        step: "03",
        label: "Trial",
        detail:
          "Interim maintenance arguments, cross-examination, and structured visitation hearings.",
      },
      {
        step: "04",
        label: "Resolution",
        detail:
          "Final settlement recording, decree execution, or High Court quashing u/s 528 BNSS.",
      },
    ],
  },
  {
    id: "criminal-defence",
    index: "02",
    roman: "II",
    title: "Criminal Defence & Bail [BNSS]",
    shortTitle: "Criminal Defence & Bail",
    aphorism: "Rights first. Panic never.",
    tagline:
      "Urgent, rights-first representation from FIR scrutiny and bail to High Court quashing.",
    localImage: "/assets/chamber.webp",
    fallbackImage:
      "https://images.unsplash.com/photo-1505664194779-8beaceb93744?auto=format&fit=crop&w=1000&q=80",
    forums: [
      "Delhi District & Sessions Courts",
      "High Court of Delhi",
      "Supreme Court of India",
    ],
    overview:
      "Under the Bharatiya Nyaya Sanhita (BNS) and Bharatiya Nagarik Suraksha Sanhita (BNSS), early procedural strategy determines liberty. The Chamber handles time-sensitive bail applications, quashing petitions, and Section 138 NI Act proceedings.",
    keyMatters: [
      "Anticipatory & Regular Bail (Sec. 482 & 483 BNSS)",
      "FIR Quashing Petitions u/s 528 BNSS before Delhi High Court",
      "Cheque Dishonour & Recovery u/s 138 NI Act",
      "Sec. 35(3) BNSS Police Notice & EOW Representation",
    ],
    approach:
      "Rapid case-file audit within hours of engagement to protect personal liberty and prevent procedural overreach.",
    procedureSteps: [
      {
        step: "01",
        label: "Notice",
        detail:
          "Immediate scrutiny of FIR, Sec. 35(3) BNSS notice, or Sec. 138 NI Act demand.",
      },
      {
        step: "02",
        label: "Filing",
        detail:
          "Drafting Anticipatory Bail (Sec. 482), Regular Bail (Sec. 483), or Quashing petition.",
      },
      {
        step: "03",
        label: "Trial",
        detail:
          "Urgent Sessions / High Court hearings, charge framing arguments, and witness defence.",
      },
      {
        step: "04",
        label: "Resolution",
        detail:
          "Bail confirmation, compounding u/s 147 NI Act, quashing, or acquittal.",
      },
    ],
  },
  {
    id: "civil-property",
    index: "03",
    roman: "III",
    title: "Civil & Property Disputes",
    shortTitle: "Civil & Property",
    aphorism: "Paper wins property.",
    tagline:
      "Protecting title, possession, and commercial stakes across Delhi-NCR real estate and civil courts.",
    localImage: "/assets/chamber.webp",
    fallbackImage:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1000&q=80",
    forums: [
      "High Court of Delhi (Original & Appellate Side)",
      "District Commercial & Civil Courts",
      "Delhi RERA & NCDRC",
    ],
    overview:
      "Urban property and civil disputes in Delhi-NCR require swift interim protection to prevent third-party alienation. Our practice focuses on injunction suits, ancestral partition, specific performance, and landlord-tenant enforcement.",
    keyMatters: [
      "Partition Suits & Ancestral Coparcenary Rights",
      "Ad-Interim Injunctions (Order XXXIX Rules 1 & 2 CPC)",
      "Landlord-Tenant Eviction & Mesne Profits",
      "Specific Performance & RERA Execution",
    ],
    approach:
      "Meticulous title-chain verification paired with decisive interim applications to preserve status quo.",
    procedureSteps: [
      {
        step: "01",
        label: "Notice",
        detail:
          "Chain-of-title audit, mutation verification, and formal legal notice dispatch.",
      },
      {
        step: "02",
        label: "Filing",
        detail:
          "Instituting plaint for partition, declaration, or specific performance with stay application.",
      },
      {
        step: "03",
        label: "Trial",
        detail:
          "Order XXXIX status quo arguments, admission/denial, and documentary evidence.",
      },
      {
        step: "04",
        label: "Resolution",
        detail:
          "Preliminary/final partition decree, mediation settlement, or execution proceedings.",
      },
    ],
  },
  {
    id: "advisory-corporate",
    index: "04",
    roman: "IV",
    title: "Advisory & Corporate",
    shortTitle: "Advisory & Corporate",
    aphorism: "Preventive counsel costs less.",
    tagline:
      "Preventive counsel for founders, talent, and enterprises alongside public legal literacy.",
    localImage: "/assets/chamber.webp",
    fallbackImage:
      "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=1000&q=80",
    forums: [
      "Commercial Courts · New Delhi",
      "Arbitral Tribunals (DIAC)",
      "High Court of Delhi (IP & Defamation)",
    ],
    overview:
      "Modern businesses and digital creators require agreements built for Indian enforceability—not recycled templates. Alongside founder and IP advisory, Advocate Kanika Bhardwaj leads @advocate.kanika to translate complex statutory rights into plain-spoken public awareness.",
    keyMatters: [
      "Founders’ Agreements, SHA & Commercial Audits",
      "Creator, Talent & Brand Endorsement Contracts",
      "Online Defamation, Takedown & John Doe Relief",
      "Workplace POSH Compliance & IC Advisory",
    ],
    approach:
      "Commercially fluent drafting designed to prevent litigation while preserving strong remedies if a dispute arises.",
    procedureSteps: [
      {
        step: "01",
        label: "Notice",
        detail:
          "Contractual risk audit, IP verification, or intermediary takedown notice (IT Rules).",
      },
      {
        step: "02",
        label: "Filing",
        detail:
          "Drafting bespoke agreements, Sec. 9/11 arbitration petitions, or defamation plaints.",
      },
      {
        step: "03",
        label: "Trial",
        detail:
          "Commercial Court / DIAC arbitral hearings and urgent interim restraint motions.",
      },
      {
        step: "04",
        label: "Resolution",
        detail:
          "Arbitral award, negotiated settlement deed, or ongoing retainer compliance.",
      },
    ],
  },
];

// Illustrative matter distribution removed to maintain strict BCI Rule 36 compliance.
