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

export interface AwarenessItem {
  id: string;
  slug: string;
  title: string;
  format: "REEL" | "BROADCAST" | "ARTICLE";
  badge: string;
  channel: string;
  category: string;
  duration: string;
  publishedDate: string;
  localImage: string;
  fallbackImage: string;
  excerpt: string;
  keyTakeaways: string[];
  content: string[];
  externalUrl: string;
}

export const HERO_MEDIA = {
  localImage: "/assets/portrait.jpg",
  fallbackImage:
    "https://images.unsplash.com/photo-1551836022-deb4988cc6c0?auto=format&fit=crop&w=1200&q=85",
  alt: "Advocate Kanika Bhardwaj — Delhi High Court & Supreme Court Portrait",
};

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

export const AWARENESS_ITEMS: AwarenessItem[] = [
  {
    id: "media-3",
    slug: "dd-national-broadcast-public-awareness",
    title: "DD National Broadcast & Public Awareness: Everyday Legal Rights",
    format: "BROADCAST",
    badge: "Broadcast Feature",
    channel: "DD National · Live Panel",
    category: "Family & Constitutional Law",
    duration: "22:15 · National Telecast",
    publishedDate: "28 Nov 2026",
    localImage: "/assets/broadcast.jpg",
    fallbackImage:
      "https://images.unsplash.com/photo-1478737270239-2f02b77fc618?auto=format&fit=crop&w=1200&q=85",
    excerpt:
      "Official DD National broadcast panel examining stridhan ownership, residence orders under the DV Act, workplace POSH remedies, and accessible legal aid.",
    keyTakeaways: [
      "A woman holds absolute ownership over her stridhan; in-laws act merely as trustees.",
      "Shared household residence rights under Section 17 PWDVA apply irrespective of property title.",
      "POSH Internal Committees must complete inquiries within 90 days of complaint.",
    ],
    content: [
      "Appearing on DD National's public legal literacy broadcast, Advocate Kanika Bhardwaj answered citizen questions from across India on matrimonial rights, financial maintenance, and workplace safety.",
      "The discussion emphasized preventive documentation—preserving invoices, bank transfers, and written communications—so citizens can invoke statutory remedies swiftly and confidently.",
    ],
    externalUrl: "https://youtube.com/@kanikabhardwajlawfirm6230",
  },
  {
    id: "media-1",
    slug: "zero-fir-rights-police-station",
    title: "Zero FIR & Your Rights at a Police Station",
    format: "REEL",
    badge: "Reel Explainer · 420K Views",
    channel: "@advocate.kanika · Instagram",
    category: "Criminal Law",
    duration: "01:18 · 420K Views",
    publishedDate: "18 Dec 2026",
    localImage: "/assets/hero-court.webp",
    fallbackImage:
      "https://images.unsplash.com/photo-1589994965851-a8f479c573a9?auto=format&fit=crop&w=900&q=80",
    excerpt:
      "A police station cannot turn you away citing territorial jurisdiction. How Section 173 BNSS makes Zero FIR an enforceable statutory right.",
    keyTakeaways: [
      "Any police station must record cognizable information regardless of where the offence occurred.",
      "Zero FIR is numbered '0' and transferred to the jurisdictional station without delay.",
      "If refused, escalate in writing to the DCP / Superintendent of Police under Section 173(4) BNSS.",
    ],
    content: [
      "One of the most common hurdles citizens face in urgent situations is being redirected from one police station to another over territorial limits. Under Section 173 of the Bharatiya Nagarik Suraksha Sanhita (BNSS), statutory recognition has been formally accorded to Zero FIR.",
      "A Zero FIR ensures immediate preservation of evidence and medical examination—especially critical in assault, cyber-fraud, or missing-person complaints—before the file is transferred to the concerned police station.",
    ],
    externalUrl: "https://www.instagram.com/advocate.kanika/",
  },
  {
    id: "media-2",
    slug: "anticipatory-bail-under-bnss",
    title: "Anticipatory Bail Under BNSS: What Actually Changed",
    format: "ARTICLE",
    badge: "Briefing · 4 min read",
    channel: "Chamber Briefing · Delhi High Court",
    category: "Criminal Defence",
    duration: "4 min read",
    publishedDate: "09 Dec 2026",
    localImage: "/assets/portrait.jpg",
    fallbackImage:
      "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=900&q=80",
    excerpt:
      "Transitioning from Section 438 CrPC to Section 482 BNSS: practical nuances on transit bail, interim protection, and conditions imposed by Sessions Courts.",
    keyTakeaways: [
      "Section 482 BNSS retains the High Court and Sessions Court's power to grant pre-arrest bail.",
      "Courts weigh cooperation with investigation, gravity of accusation, and flight risk.",
      "Notice under Section 35(3) BNSS remains a critical threshold safeguard for offences up to 7 years.",
    ],
    content: [
      "With the enforcement of the Bharatiya Nagarik Suraksha Sanhita (BNSS), Section 482 replaces Section 438 CrPC for anticipatory bail. While the core constitutional protection against arbitrary arrest remains intact, procedural timelines and electronic summons require careful attention.",
      "Early filing with complete documentary context—including chat records, financial trails, or prior complaints—significantly strengthens the prayer for interim protection on the first date of hearing.",
    ],
    externalUrl: "https://www.instagram.com/advocate.kanika/",
  },
  {
    id: "media-4",
    slug: "ancestral-property-daughters-coparcenary-rights",
    title: "Ancestral Property & Daughters’ Equal Coparcenary Rights",
    format: "ARTICLE",
    badge: "Briefing · 5 min read",
    channel: "Chamber Briefing · Civil & Property",
    category: "Civil & Property Disputes",
    duration: "5 min read",
    publishedDate: "15 Nov 2026",
    localImage: "/assets/gold-texture.webp",
    fallbackImage:
      "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=900&q=80",
    excerpt:
      "How Vineeta Sharma v. Rakesh Sharma settles a daughter's birthright in Hindu Undivided Family property—and how to seek an injunction in partition suits.",
    keyTakeaways: [
      "Daughters are coparceners by birth with equal shares, regardless of whether the father was alive in 2005.",
      "Oral partitions without registered deeds or public mutation carry high evidentiary hurdles.",
      "Seek an Order XXXIX ad-interim status quo order immediately to prevent third-party sale.",
    ],
    content: [
      "Despite settled Supreme Court precedent, daughters are frequently excluded from ancestral property settlements through informal family arrangements or backdated relinquishment deeds.",
      "In Delhi High Court and District Court partition suits, pairing a clear genealogical chart with an application for ad-interim injunction prevents co-sharers from alienating undivided property during trial.",
    ],
    externalUrl: "https://www.instagram.com/advocate.kanika/",
  },
  {
    id: "media-5",
    slug: "cheque-bounce-sec-138-ni-act-guide",
    title: "Cheque Bounce (Sec. 138 NI Act): Timeline & Legal Notice Guide",
    format: "REEL",
    badge: "Reel Explainer · 310K Views",
    channel: "@advocate.kanika · Instagram",
    category: "Commercial & Criminal Law",
    duration: "01:08 · 310K Views",
    publishedDate: "02 Nov 2026",
    localImage: "/assets/broadcast.jpg",
    fallbackImage:
      "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=900&q=80",
    excerpt:
      "Miss a single statutory day and your complaint can fail on limitation. Here is the exact 30–15–30 day calendar for Section 138 recovery.",
    keyTakeaways: [
      "Dispatch the statutory demand notice within 30 days of receiving the bank's cheque return memo.",
      "The drawer has 15 days from receipt of notice to pay; cause of action arises on Day 16.",
      "File the criminal complaint before the Magistrate within 30 days thereafter.",
    ],
    content: [
      "Section 138 of the Negotiable Instruments Act remains one of the sharpest remedies for commercial and personal loan recovery—yet technical errors in notice wording or limitation calculation routinely derail valid claims.",
      "Always preserve the original dishonoured cheque, bank return memo with seal, and Speed Post / Registered AD tracking receipt.",
    ],
    externalUrl: "https://www.instagram.com/advocate.kanika/",
  },
  {
    id: "media-6",
    slug: "online-harassment-cyber-defamation-remedies",
    title: "Online Harassment & Cyber Defamation: Immediate Legal Remedies",
    format: "ARTICLE",
    badge: "Briefing · 3 min read",
    channel: "Chamber Briefing · Advisory",
    category: "Cyber & Creator Law",
    duration: "3 min read",
    publishedDate: "21 Oct 2026",
    localImage: "/assets/chamber.webp",
    fallbackImage:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=80",
    excerpt:
      "Practical steps for creators, professionals, and families facing morphed media, impersonation, or defamatory campaigns—before evidence disappears.",
    keyTakeaways: [
      "Preserve URLs, timestamps, and hash-verified screenshots under Section 63 BSA before reporting.",
      "File on cybercrime.gov.in alongside a formal complaint to the Delhi Police Cyber Cell.",
      "Seek urgent John Doe / Ashok Kumar civil injunctions before the Delhi High Court for takedowns.",
    ],
    content: [
      "Digital defamation and non-consensual content spread within hours, making speed and evidentiary preservation paramount. Deleting or blocking an account without capturing full URLs and metadata often weakens subsequent prosecution.",
      "Simultaneous civil takedown notices to intermediaries under the IT Rules 2021 and criminal complaints under BNS/IT Act provisions provide rapid dual-track relief.",
    ],
    externalUrl: "https://www.instagram.com/advocate.kanika/",
  },
];

export const MATTER_DISTRIBUTION = [
  {
    id: "family",
    label: "Matrimonial & Family Law",
    pct: 34,
    color: "#C2A162",
    forums: "Saket, Patiala House & Tis Hazari Family Courts",
    note: "Mutual consent, maintenance u/s 144 BNSS, custody & PWDVA matters.",
  },
  {
    id: "criminal",
    label: "Criminal Defence & Bail [BNSS]",
    pct: 28,
    color: "#121316",
    forums: "Sessions Courts & High Court of Delhi",
    note: "Anticipatory/regular bail u/s 482–483 BNSS, quashing & NI Act Sec. 138.",
  },
  {
    id: "civil",
    label: "Civil & Property Disputes",
    pct: 22,
    color: "#7C6640",
    forums: "High Court Original Side, Civil Courts & RERA",
    note: "Partition suits, Order XXXIX injunctions & landlord-tenant enforcement.",
  },
  {
    id: "advisory",
    label: "Advisory & Corporate",
    pct: 16,
    color: "#8D8980",
    forums: "Commercial Courts, DIAC & Digital Media",
    note: "Founder/creator contracts, defamation takedowns & POSH compliance.",
  },
];

export const WORKFLOW_STAGES = [
  {
    step: "01",
    title: "Intake & Conflict Check",
    sla: "Within 4 Hours",
    desc: "Your brief is logged via the Chamber Intake Slip, screened for opposing-party conflicts, and assigned a docket reference.",
  },
  {
    step: "02",
    title: "Document & Limitation Audit",
    sla: "Same Day",
    desc: "FIRs, court notices, agreements, or return memos are reviewed to verify statutory limitation and immediate relief urgency.",
  },
  {
    step: "03",
    title: "Strategy Conference",
    sla: "24–48 Hours",
    desc: "Focused 30–45 minute chamber, video, or phone conference with Advocate Kanika Bhardwaj to map procedural options.",
  },
  {
    step: "04",
    title: "Vakalatnama & Filing",
    sla: "Scheduled",
    desc: "Formal engagement execution, drafting of petitions/notices, and appearance before the concerned Delhi court or forum.",
  },
];

export const CHAMBER_FAQS = [
  {
    question: "Which courts does Advocate Kanika Bhardwaj practise before?",
    answer:
      "Advocate Kanika Bhardwaj practises before the High Court of Delhi, Supreme Court of India, and Delhi District & Sessions Courts including Saket, Patiala House, Tis Hazari, and Rohini.",
  },
  {
    question: "How does a Video Consultation compare to a Chamber Visit?",
    answer:
      "Both formats cover conflict checks, document review, and procedural strategy. Video Consultations suit Delhi NCR or outstation clients needing rapid assessment, while Chamber Visits at Saket (Chamber No. 386) or GK-1 (258 L.G.F) are ideal for physical file inspection.",
  },
  {
    question: "What documents should I bring or share before the consultation?",
    answer:
      "Keep copies of any FIR, police notice (Sec. 35 BNSS), court summons, legal notice, dishonoured cheque with bank return memo, property title/agreement, or prior court orders ready in chronological order.",
  },
  {
    question: "What are the Chamber Desk response timelines?",
    answer:
      "Intake briefs logged through this portal undergo conflict screening and receive a response within 4 working hours (Mon–Sat, 10:00 AM – 7:00 PM IST). Urgent bail or stay matters are flagged for priority triage.",
  },
  {
    question: "Is my consultation inquiry kept confidential?",
    answer:
      "Yes. All facts, summaries, and documents shared during intake or consultation are treated with strict professional confidentiality by the Chamber Desk.",
  },
  {
    question: "Are outcomes or timelines guaranteed under Indian law?",
    answer:
      "No. Under Bar Council of India Rule 36, advocates do not advertise or guarantee outcomes. Judicial orders depend on facts, evidence, statutory limitation, and court discretion; submitting an inquiry does not create an advocate-client relationship until formally confirmed.",
  },
];

export const SITUATION_STAGES = [
  {
    step: "01",
    title: "Received a Notice",
    subtitle: "Legal notice, summon, or cheque bounce",
    matterTitle: "Advisory & Corporate",
    nextSteps: [
      "Preserve the envelope, postal tracking, and exact date of receipt to lock statutory reply windows.",
      "Do not send an informal WhatsApp or email admission before legal review.",
      "Share the notice PDF for a limitation and counter-claim assessment.",
    ],
  },
  {
    step: "02",
    title: "Urgent Matter / Bail",
    subtitle: "FIR, anticipatory bail, stay/injunction",
    matterTitle: "Criminal Defence & Bail [BNSS]",
    nextSteps: [
      "Obtain the FIR copy, GD entry, or Sec. 35(3) BNSS notice details immediately.",
      "Collate alibi records, chats, or financial trails supporting interim protection.",
      "Move promptly for Anticipatory Bail (Sec. 482 BNSS) or urgent High Court stay.",
    ],
  },
  {
    step: "03",
    title: "Ongoing Dispute",
    subtitle: "Divorce, custody, property partition, trial",
    matterTitle: "Matrimonial & Family Law",
    nextSteps: [
      "Assemble the complete order sheet, pleadings, and evidence filed so far.",
      "Identify missed interim reliefs (maintenance, custody visitation, or Order XXXIX stay).",
      "Evaluate mediation viability alongside parallel High Court remedies.",
    ],
  },
  {
    step: "04",
    title: "Advisory & Prevention",
    subtitle: "Contracts, compliance, defamation, consultation",
    matterTitle: "Civil & Property Disputes",
    nextSteps: [
      "Audit draft agreements, SHA, brand contracts, or property title chains before signing.",
      "Preserve URLs and timestamps under Sec. 63 BSA if facing online defamation.",
      "Establish clear notice and dispute-resolution clauses enforceable in Delhi courts.",
    ],
  },
];

export const PROCESS_RAIL_STEPS = [
  {
    step: "01",
    title: "Initial Triage",
    detail: "Conflict check, urgency tagging, and docket assignment within 4 working hours.",
  },
  {
    step: "02",
    title: "Document Review",
    detail: "Chronological audit of FIRs, notices, orders, agreements, and limitation dates.",
  },
  {
    step: "03",
    title: "Legal Strategy",
    detail: "Plain-spoken conference mapping forum jurisdiction, interim relief, and risks.",
  },
  {
    step: "04",
    title: "Drafting & Filing",
    detail: "Precision preparation of notices, petitions, affidavits, and vakalatnama.",
  },
  {
    step: "05",
    title: "Court Representation",
    detail: "Focused oral advocacy before Delhi High Court, Supreme Court & District Courts.",
  },
  {
    step: "06",
    title: "Updates & Closure",
    detail: "Hearing-by-hearing order summaries, certified copies, and decree execution.",
  },
];
