"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, CheckCircle2, Loader2, Mail, Phone } from "lucide-react";
import { PRACTICE_AREAS } from "@/data/practice";
import { CHAMBER_INFO } from "@/data/chamberInfo";
import { DocketLabel } from "@/components/ui/DocketLabel";
import { EditorialButton } from "@/components/ui/EditorialButton";
import { EditorialFooter } from "@/components/layout/EditorialFooter";
import { EditorialReveal } from "@/components/motion/EditorialReveal";
import { SplitTextReveal } from "@/components/motion/SplitTextReveal";
import { HairlineDivider } from "@/components/ui/HairlineDivider";
import type { ConsultationMode, UrgencyLevel } from "@/lib/validations";

interface ClosingStatementProps {
  preselectedMatter?: string;
  preselectedSubTopic?: string;
  onOpenDrawer: () => void;
}

const MATTER_OPTIONS = [
  ...PRACTICE_AREAS.map((p) => p.title),
  "General Legal Notice / Other",
];

export function ClosingStatement({
  preselectedMatter,
  preselectedSubTopic,
  onOpenDrawer,
}: ClosingStatementProps) {
  const [matterCategory, setMatterCategory] = useState(
    preselectedMatter || MATTER_OPTIONS[0]
  );
  const [city, setCity] = useState("New Delhi");
  const [urgency, setUrgency] = useState<UrgencyLevel>("THIS_WEEK");
  const [preferredMode, setPreferredMode] =
    useState<ConsultationMode>("CHAMBER");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [summary, setSummary] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedLeadId, setSubmittedLeadId] = useState<string | null>(null);

  useEffect(() => {
    if (preselectedMatter) {
      setMatterCategory(preselectedMatter);
      setSubmittedLeadId(null);
    }
    if (preselectedSubTopic) {
      setSummary(`Regarding: ${preselectedSubTopic}. `);
    }
  }, [preselectedMatter, preselectedSubTopic]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          phone,
          email,
          city,
          matterCategory,
          urgency,
          preferredMode,
          summary,
          source: "WEBSITE",
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(
          data.error || "Unable to log brief. Please check your details."
        );
        return;
      }

      setSubmittedLeadId(data.lead?.id ?? "DOCKET-LOGGED");
    } catch {
      setErrorMsg("Network error. Please retry in a moment.");
    } finally {
      setSubmitting(false);
    }
  };

  const resetForm = () => {
    setSubmittedLeadId(null);
    setName("");
    setPhone("");
    setEmail("");
    setSummary("");
    setErrorMsg(null);
  };

  return (
    <footer
      id="closing"
      className="relative z-10 bg-obsidian px-4 pb-12 pt-20 text-[#F5F2EB] sm:px-8 lg:px-12 lg:pt-28"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left 7 Columns: Chamber Consultation Slip */}
          <EditorialReveal tier="high" className="lg:col-span-7">
            <div className="glass-dark bg-[#121418]/85 p-6 sm:p-10">
              <div className="flex items-center justify-between border-b border-hairline-dark pb-4">
                <DocketLabel>09 // CLOSING STATEMENT &amp; INTAKE</DocketLabel>
                <DocketLabel tone="light-muted" className="text-[10px]">
                  CONFIDENTIAL BRIEF
                </DocketLabel>
              </div>

              <h2 className="mt-5 font-serif text-3xl font-normal tracking-[-0.03em] text-[#F5F2EB] sm:text-4xl">
                Submit a Consultation Slip
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-[#F5F2EB]/70 sm:text-sm">
                Complete this docket slip for conflict screening and appointment
                confirmation. Submitting an inquiry does not create an
                advocate–client relationship.
              </p>

              {submittedLeadId ? (
                <div className="mt-8 border border-brass/45 bg-obsidian/85 p-7 text-center">
                  <CheckCircle2 className="mx-auto h-10 w-10 text-brass" />
                  <h3 className="mt-4 font-serif text-3xl text-[#F5F2EB]">
                    Case Brief Logged
                  </h3>
                  <p className="mx-auto mt-2 max-w-md text-sm text-[#F5F2EB]/75">
                    Thank you, <strong className="text-[#F5F2EB]">{name}</strong>.
                    Your inquiry regarding{" "}
                    <strong className="text-[#F5F2EB]">{matterCategory}</strong>{" "}
                    has been recorded by the Chamber Desk.
                  </p>
                  <p className="docket-code mx-auto mt-5 inline-block border border-hairline-dark px-4 py-2 text-brass">
                    DOCKET REF: {submittedLeadId}
                  </p>
                  <div className="mt-6">
                    <EditorialButton variant="secondary" onClick={resetForm}>
                      Submit Another Brief
                    </EditorialButton>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="docket-code block text-[10px] text-[#F5F2EB]/70">
                        Matter Category *
                      </label>
                      <select
                        value={matterCategory}
                        onChange={(e) => setMatterCategory(e.target.value)}
                        className="mt-1.5 w-full border border-hairline-dark bg-[#0A0B0D] px-3.5 py-2.5 text-sm text-[#F5F2EB] outline-none focus:border-brass"
                      >
                        {MATTER_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="docket-code block text-[10px] text-[#F5F2EB]/70">
                        City / Court Jurisdiction *
                      </label>
                      <input
                        type="text"
                        required
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        className="mt-1.5 w-full border border-hairline-dark bg-[#0A0B0D] px-3.5 py-2.5 text-sm text-[#F5F2EB] outline-none focus:border-brass"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="docket-code block text-[10px] text-[#F5F2EB]/70">
                        Urgency
                      </label>
                      <div className="mt-1.5 grid grid-cols-3 gap-1.5">
                        {(
                          [
                            { label: "Urgent", val: "IMMEDIATE" },
                            { label: "This Week", val: "THIS_WEEK" },
                            { label: "Planned", val: "FLEXIBLE" },
                          ] as const
                        ).map((u) => (
                          <button
                            key={u.val}
                            type="button"
                            onClick={() => setUrgency(u.val)}
                            className={`docket-code cursor-pointer border py-2 text-[10px] transition-colors ${
                              urgency === u.val
                                ? "border-brass bg-brass text-obsidian"
                                : "border-hairline-dark bg-[#0A0B0D] text-[#F5F2EB]/75 hover:border-brass/60"
                            }`}
                          >
                            {u.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="docket-code block text-[10px] text-[#F5F2EB]/70">
                        Preferred Mode
                      </label>
                      <div className="mt-1.5 grid grid-cols-3 gap-1.5">
                        {(
                          [
                            { label: "Chamber", val: "CHAMBER" },
                            { label: "Video", val: "VIDEO" },
                            { label: "Call", val: "PHONE" },
                          ] as const
                        ).map((m) => (
                          <button
                            key={m.val}
                            type="button"
                            onClick={() => setPreferredMode(m.val)}
                            className={`docket-code cursor-pointer border py-2 text-[10px] transition-colors ${
                              preferredMode === m.val
                                ? "border-brass bg-brass text-obsidian"
                                : "border-hairline-dark bg-[#0A0B0D] text-[#F5F2EB]/75 hover:border-brass/60"
                            }`}
                          >
                            {m.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <div>
                      <label className="docket-code block text-[10px] text-[#F5F2EB]/70">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your full name"
                        className="mt-1.5 w-full border border-hairline-dark bg-[#0A0B0D] px-3.5 py-2.5 text-sm text-[#F5F2EB] outline-none focus:border-brass"
                      />
                    </div>
                    <div>
                      <label className="docket-code block text-[10px] text-[#F5F2EB]/70">
                        Phone / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98XXX XXXXX"
                        className="mt-1.5 w-full border border-hairline-dark bg-[#0A0B0D] px-3.5 py-2.5 text-sm text-[#F5F2EB] outline-none focus:border-brass"
                      />
                    </div>
                    <div>
                      <label className="docket-code block text-[10px] text-[#F5F2EB]/70">
                        Email (Optional)
                      </label>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@example.com"
                        className="mt-1.5 w-full border border-hairline-dark bg-[#0A0B0D] px-3.5 py-2.5 text-sm text-[#F5F2EB] outline-none focus:border-brass"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="docket-code block text-[10px] text-[#F5F2EB]/70">
                      Brief Summary *
                    </label>
                    <textarea
                      required
                      rows={3}
                      value={summary}
                      onChange={(e) => setSummary(e.target.value)}
                      placeholder="Nature of matter, forum/police station (if any), and dates."
                      className="mt-1.5 w-full border border-hairline-dark bg-[#0A0B0D] px-3.5 py-2.5 text-sm text-[#F5F2EB] outline-none focus:border-brass"
                    />
                  </div>

                  {errorMsg && (
                    <p className="border border-red-500/40 bg-red-950/50 px-4 py-2.5 text-xs text-red-200">
                      {errorMsg}
                    </p>
                  )}

                  <div className="flex flex-col items-start justify-between gap-4 border-t border-hairline-dark pt-5 sm:flex-row sm:items-center">
                    <span className="text-[11px] text-[#F5F2EB]/55">
                      Conflict check precedes every consultation.
                    </span>
                    <EditorialButton
                      type="submit"
                      variant="primary-dark"
                      disabled={submitting}
                    >
                      {submitting && (
                        <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      )}
                      <span>
                        {submitting ? "Logging Brief..." : "Submit Case Brief"}
                      </span>
                    </EditorialButton>
                  </div>
                </form>
              )}
            </div>
          </EditorialReveal>

          {/* Right 5 Columns: Closing Editorial Statement & Direct Desk */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <DocketLabel>A Matter Worth Handling Well</DocketLabel>
              <SplitTextReveal
                text="Disciplined Counsel, Every Stage."
                italicWords={["Every", "Stage"]}
                className="mt-4 font-serif text-4xl font-normal leading-[1.05] tracking-[-0.03em] text-[#F5F2EB] sm:text-5xl"
              />
              <HairlineDivider tone="brass" className="mt-5 max-w-[140px]" />
              <p className="mt-5 text-sm leading-relaxed text-[#F5F2EB]/75 sm:text-base">
                Whether responding to a statutory notice, preparing a bail
                application, or seeking clarity on civil or matrimonial rights,
                the Chamber Desk reviews every inquiry confidentially.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <EditorialButton variant="secondary" onClick={onOpenDrawer}>
                  <span>Open Consultation Drawer</span>
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </EditorialButton>
              </div>
            </div>

            <div className="mt-10 space-y-3 border-t border-hairline-dark pt-6 text-sm text-[#F5F2EB]/85">
              <a
                href={CHAMBER_INFO.phoneHref}
                className="flex items-center gap-2.5 hover:text-brass"
              >
                <Phone className="h-4 w-4 text-brass" />
                <span>{CHAMBER_INFO.phoneDisplay}</span>
              </a>
              <a
                href={`mailto:${CHAMBER_INFO.email}`}
                className="flex items-center gap-2.5 hover:text-brass"
              >
                <Mail className="h-4 w-4 text-brass" />
                <span>{CHAMBER_INFO.email}</span>
              </a>
              <p className="pt-1 text-xs text-[#F5F2EB]/60">
                {CHAMBER_INFO.addresses.courtChamber}
                <br />
                {CHAMBER_INFO.addresses.officeAddress}
              </p>
            </div>
          </div>
        </div>

        <EditorialFooter />
      </div>
    </footer>
  );
}
