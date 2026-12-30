export interface AwarenessItem {
  id: string;
  slug: string;
  title: string;
  format: "REEL" | "BROADCAST" | "ARTICLE";
  badge: string;
  channel: string;
  category: string;
  metaLabel: string;
  localImage: string;
  fallbackImage: string;
  excerpt: string;
  keyTakeaways: string[];
  content: string[];
  externalUrl?: string;
}

export const AWARENESS_ITEMS: AwarenessItem[] = [
  {
    id: "media-3",
    slug: "dd-national-broadcast-public-awareness",
    title: "DD National: Public Legal Awareness Discussion",
    format: "BROADCAST",
    badge: "Broadcast Feature",
    channel: "DD National",
    category: "Public Legal Literacy",
    metaLabel: "Television Panel",
    localImage: "/assets/broadcast.jpg",
    fallbackImage:
      "https://images.unsplash.com/photo-1478737270239-2f02b77fc618?auto=format&fit=crop&w=1200&q=85",
    excerpt:
      "Informational discussion on everyday statutory rights, domestic protection frameworks, and accessible legal awareness for citizens.",
    keyTakeaways: [
      "Understanding statutory rights under Indian family and protective legislation.",
      "Importance of maintaining contemporaneous documentary records.",
      "Knowing where and how to seek formal legal representation when needed.",
    ],
    content: [
      "As part of public legal literacy outreach on DD National, Advocate Kanika Bhardwaj discussed everyday statutory rights and procedural safeguards available to citizens under Indian law.",
      "These broadcasts are intended strictly for general public awareness and legal education, not as personalised legal advice for individual disputes.",
    ],
    externalUrl: "https://youtube.com/@kanikabhardwajlawfirm6230",
  },
  {
    id: "media-1",
    slug: "zero-fir-rights-police-station",
    title: "Zero FIR & Citizen Rights at a Police Station",
    format: "REEL",
    badge: "Legal Literacy · Reel",
    channel: "@advocate.kanika",
    category: "Criminal Procedure (BNSS)",
    metaLabel: "Sec. 173 BNSS",
    localImage: "/assets/hero-court.webp",
    fallbackImage:
      "https://images.unsplash.com/photo-1589994965851-a8f479c573a9?auto=format&fit=crop&w=900&q=80",
    excerpt:
      "How Section 173 of the Bharatiya Nagarik Suraksha Sanhita enables recording of a Zero FIR irrespective of territorial jurisdiction.",
    keyTakeaways: [
      "Cognizable information may be recorded at any police station regardless of where the incident occurred.",
      "A Zero FIR is numbered '0' and transferred to the jurisdictional station.",
      "Written escalation remedies exist under Section 173(4) BNSS if registration is declined.",
    ],
    content: [
      "Under Section 173 of the Bharatiya Nagarik Suraksha Sanhita (BNSS), statutory recognition has been formally accorded to Zero FIR.",
      "A Zero FIR ensures immediate preservation of evidence and medical examination—especially critical in urgent complaints—before the file is transferred to the concerned police station.",
    ],
    externalUrl: "https://www.instagram.com/advocate.kanika/",
  },
  {
    id: "media-2",
    slug: "anticipatory-bail-under-bnss",
    title: "Anticipatory Bail Under BNSS: Statutory Overview",
    format: "ARTICLE",
    badge: "Legal Journal · Briefing",
    channel: "Chamber Note",
    category: "Criminal Defence",
    metaLabel: "Sec. 482 BNSS",
    localImage: "/assets/portrait.jpg",
    fallbackImage:
      "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=900&q=80",
    excerpt:
      "Understanding the transition from Section 438 CrPC to Section 482 BNSS and the factors Sessions and High Courts examine.",
    keyTakeaways: [
      "Section 482 BNSS retains the High Court and Sessions Court's power to grant pre-arrest bail.",
      "Courts weigh cooperation with investigation, nature of accusation, and flight risk.",
      "Notice under Section 35(3) BNSS remains a key procedural safeguard.",
    ],
    content: [
      "With the enforcement of the Bharatiya Nagarik Suraksha Sanhita (BNSS), Section 482 replaces Section 438 CrPC for anticipatory bail.",
      "Preparing complete documentary context prior to filing assists counsel in presenting clear grounds before the appropriate court.",
    ],
  },
  {
    id: "media-4",
    slug: "ancestral-property-daughters-coparcenary-rights",
    title: "Ancestral Property & Daughters’ Coparcenary Rights",
    format: "ARTICLE",
    badge: "Legal Journal · Briefing",
    channel: "Chamber Note",
    category: "Civil & Property",
    metaLabel: "Coparcenary Law",
    localImage: "/assets/gold-texture.webp",
    fallbackImage:
      "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=900&q=80",
    excerpt:
      "How Vineeta Sharma v. Rakesh Sharma clarified a daughter's birthright in Hindu Undivided Family property and interim injunction remedies.",
    keyTakeaways: [
      "Daughters are coparceners by birth with equal shares in ancestral HUF property.",
      "Registered deeds and mutation records carry strong evidentiary weight.",
      "Order XXXIX CPC applications seek status quo against third-party alienation during suit pendency.",
    ],
    content: [
      "In partition suits involving joint family properties, establishing genealogical records and title history is essential.",
      "Seeking timely ad-interim status quo orders prevents co-sharers from creating third-party rights while a civil suit is pending.",
    ],
  },
  {
    id: "media-5",
    slug: "cheque-bounce-sec-138-ni-act-guide",
    title: "Section 138 NI Act: Statutory Notice & Limitation",
    format: "REEL",
    badge: "Legal Literacy · Reel",
    channel: "@advocate.kanika",
    category: "Commercial & Criminal",
    metaLabel: "Sec. 138 NI Act",
    localImage: "/assets/broadcast.jpg",
    fallbackImage:
      "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=900&q=80",
    excerpt:
      "An overview of the statutory 30–15–30 day calendar governing dishonoured cheques under Section 138 of the Negotiable Instruments Act.",
    keyTakeaways: [
      "Statutory demand notice must be dispatched within 30 days of receiving the bank return memo.",
      "The drawer is afforded 15 days from receipt of notice to make payment.",
      "Complaint before the Judicial Magistrate must be instituted within 30 days thereafter.",
    ],
    content: [
      "Section 138 of the Negotiable Instruments Act is governed by strict statutory limitation timelines.",
      "Preserving the original dishonoured cheque, bank return memo, and postal dispatch proof is critical before initiating proceedings.",
    ],
    externalUrl: "https://www.instagram.com/advocate.kanika/",
  },
  {
    id: "media-6",
    slug: "online-harassment-cyber-defamation-remedies",
    title: "Online Harassment & Cyber Defamation: Procedural Steps",
    format: "ARTICLE",
    badge: "Legal Journal · Briefing",
    channel: "Chamber Note",
    category: "Digital & Creator Law",
    metaLabel: "Sec. 63 BSA / IT Rules",
    localImage: "/assets/chamber.webp",
    fallbackImage:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=80",
    excerpt:
      "Evidence preservation and intermediary takedown procedures for individuals and creators facing online defamation or impersonation.",
    keyTakeaways: [
      "Preserve URLs, timestamps, and electronic records under Section 63 BSA before reporting.",
      "Report incidents promptly on cybercrime.gov.in alongside local police complaints.",
      "Civil takedown notices and injunctions may be pursued before competent courts.",
    ],
    content: [
      "Digital defamation and non-consensual content spread rapidly, making early electronic evidence preservation crucial.",
      "Combining intermediary notices under the IT Rules with formal civil or criminal remedies helps address both removal and accountability.",
    ],
  },
];
