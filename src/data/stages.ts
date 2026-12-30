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
    detail:
      "Conflict check, urgency tagging, and docket assignment within chamber working hours.",
  },
  {
    step: "02",
    title: "Document Review",
    detail:
      "Chronological audit of FIRs, notices, orders, agreements, and limitation dates.",
  },
  {
    step: "03",
    title: "Legal Strategy",
    detail:
      "Plain-spoken conference mapping forum jurisdiction, interim relief, and risks.",
  },
  {
    step: "04",
    title: "Drafting & Filing",
    detail:
      "Precision preparation of notices, petitions, affidavits, and vakalatnama.",
  },
  {
    step: "05",
    title: "Court Representation",
    detail:
      "Focused oral advocacy before Delhi High Court, Supreme Court & District Courts.",
  },
  {
    step: "06",
    title: "Updates & Closure",
    detail:
      "Hearing-by-hearing order summaries, certified copies, and decree execution.",
  },
];

export const WORKFLOW_STAGES = [
  {
    step: "01",
    title: "Intake & Conflict Check",
    sla: "Chamber Triage",
    desc: "Your brief is logged via the Chamber Intake Slip, screened for opposing-party conflicts, and assigned a docket reference.",
  },
  {
    step: "02",
    title: "Document & Limitation Audit",
    sla: "Pre-Conference",
    desc: "FIRs, court notices, agreements, or return memos are reviewed to verify statutory limitation and immediate relief urgency.",
  },
  {
    step: "03",
    title: "Strategy Conference",
    sla: "Scheduled Slot",
    desc: "Focused chamber, video, or phone conference with Advocate Kanika Bhardwaj to map procedural options.",
  },
  {
    step: "04",
    title: "Vakalatnama & Filing",
    sla: "Execution",
    desc: "Formal engagement execution, drafting of petitions/notices, and appearance before the concerned Delhi court or forum.",
  },
];
