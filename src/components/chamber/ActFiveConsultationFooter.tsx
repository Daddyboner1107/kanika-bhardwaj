"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  Instagram,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Youtube,
} from "lucide-react";
import { PRACTICE_AREAS } from "@/data/chamberData";
import { ChamberSeal } from "@/components/chamber/ChamberSeal";
import type { ConsultationMode, UrgencyLevel } from "@/lib/validations";

interface ActFiveConsultationFooterProps {
  preselectedMatter?: string;
  preselectedSubTopic?: string;
}

const MATTER_OPTIONS = [
  ...PRACTICE_AREAS.map((p) => p.title),
  "General Legal Notice / Other",
];

const QUICK_STARTERS = [
  {
    label: "Urgent Bail / FIR",
    matter: "Criminal Defence & Bail [BNSS]",
    urgency: "IMMEDIATE" as UrgencyLevel,
    template:
      "Seeking urgent representation regarding an FIR / anticipatory bail matter. Police station & sections: ",
  },
  {
    label: "Mutual Divorce",
    matter: "Matrimonial & Family Law",
    urgency: "THIS_WEEK" as UrgencyLevel,
    template:
      "Consultation regarding mutual consent divorce / maintenance terms before Delhi Family Court. Current status: ",
  },
  {
    label: "Property Stay",
    matter: "Civil & Property Disputes",
    urgency: "THIS_WEEK" as UrgencyLevel,
    template:
      "Seeking ad-interim injunction / partition advice regarding a property in Delhi-NCR. Brief facts: ",
  },
  {
    label: "Advisory / Corporate",
    matter: "Advisory & Corporate",
    urgency: "THIS_WEEK" as UrgencyLevel,
    template:
      "Need assistance drafting or reviewing a commercial contract, legal notice, or defamation matter. Details: ",
  },
];

export function ActFiveConsultationFooter({
  preselectedMatter,
  preselectedSubTopic,
}: ActFiveConsultationFooterProps) {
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

  const applyStarter = (starter: (typeof QUICK_STARTERS)[number]) => {
    setMatterCategory(starter.matter);
    setUrgency(starter.urgency);
    setSummary(starter.template);
    setSubmittedLeadId(null);
  };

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

  const reopenDisclaimer = () => {
    window.dispatchEvent(new Event("kb:open-bci-modal"));
  };

  return (
    <footer
      id="act-5"
      className="relative z-10 bg-obsidian px-4 py-16 text-[#F5F2EB] sm:px-8 lg:px-12 lg:py-20"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left: Frosted Legal Intake Slip */}
          <div className="lg:col-span-7">
            <div className="glass-dark bg-[#121418]/85 p-6 sm:p-10">
              <div className="flex items-center justify-between border-b border-hairline-dark pb-4">
                <span className="docket-code text-brass">
                  ACT V // Chamber Consultation Slip
                </span>
                <span className="docket-code text-[10px] text-[#F5F2EB]/55">
                  CONFIDENTIAL INTAKE
                </span>
              </div>

              <h2 className="mt-5 font-serif text-3xl font-normal tracking-[-0.03em] text-[#F5F2EB] sm:text-4xl">
                Request Legal Consultation
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-[#F5F2EB]/70 sm:text-sm">
                Submit your brief for conflict check and appointment
                confirmation at Saket / Delhi High Court Chambers or via video
                conference.
              </p>

              {!submittedLeadId && (
                <div className="mt-5 flex flex-wrap items-center gap-2">
                  <span className="docket-code mr-1 text-[9px] text-brass">
                    Quick-Start:
                  </span>
                  {QUICK_STARTERS.map((st) => (
                    <button
                      key={st.label}
                      type="button"
                      onClick={() => applyStarter(st)}
                      className="docket-code cursor-pointer border border-hairline-dark bg-obsidian/70 px-2.5 py-1 text-[9px] text-[#F5F2EB]/80 transition-colors hover:border-brass hover:text-brass"
                    >
                      + {st.label}
                    </button>
                  ))}
                </div>
              )}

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
                    <button
                      type="button"
                      onClick={resetForm}
                      className="docket-code cursor-pointer border border-[#F5F2EB]/40 px-5 py-2.5 text-[#F5F2EB] hover:border-brass hover:text-brass"
                    >
                      Submit Another Brief
                    </button>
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
                        placeholder="e.g., South Delhi, Gurugram"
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
                      placeholder="Nature of dispute, court/police station (if any), and upcoming hearing date."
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
                      No advocate-client relationship is formed until confirmed.
                    </span>
                    <button
                      type="submit"
                      disabled={submitting}
                      className="docket-code inline-flex cursor-pointer items-center gap-2 bg-brass px-7 py-3.5 text-obsidian transition-colors hover:bg-[#F5F2EB] disabled:opacity-60"
                    >
                      {submitting && (
                        <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      )}
                      <span>
                        {submitting ? "Logging Brief..." : "Submit Case Brief"}
                      </span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>

          {/* Right: Architectural Footer & Colophon */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div className="space-y-8">
              <div>
                <p className="docket-code text-brass">Chamber Coordinates</p>
                <h3 className="mt-3 font-serif text-3xl font-normal text-[#F5F2EB]">
                  Chambers of Advocate Kanika Bhardwaj
                </h3>
                <div className="mt-4 space-y-2.5 text-sm text-[#F5F2EB]/80">
                  <div className="flex items-start gap-2.5">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brass" />
                    <div>
                      <p className="docket-code text-[10px] text-brass">
                        Court Chamber
                      </p>
                      <p>
                        Chamber No. 386, Saket Court Complex, New Delhi 110017
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brass" />
                    <div>
                      <p className="docket-code text-[10px] text-brass">
                        Office Address
                      </p>
                      <p>258, L.G.F, Greater Kailash-1, New Delhi 110048</p>
                    </div>
                  </div>
                </div>
                <p className="docket-code mt-3 text-[10px] text-[#F5F2EB]/55">
                  Hours: Mon – Sat · 10:00 AM – 7:00 PM IST (By Appointment)
                </p>
              </div>

              <div className="border-t border-hairline-dark pt-6">
                <p className="docket-code text-brass">Chamber Desk</p>
                <div className="mt-3 space-y-2.5 text-sm text-[#F5F2EB]/85">
                  <a
                    href="tel:+919891700072"
                    className="flex items-center gap-2.5 hover:text-brass"
                  >
                    <Phone className="h-4 w-4 text-brass" />
                    <span>+91 98917 00072</span>
                  </a>
                  <a
                    href="mailto:office@advocatekanika.com"
                    className="flex items-center gap-2.5 hover:text-brass"
                  >
                    <Mail className="h-4 w-4 text-brass" />
                    <span>office@advocatekanika.com</span>
                  </a>
                  <a
                    href="https://wa.me/919891700072"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-fit items-center gap-2 border border-brass/60 bg-brass/10 px-4 py-2 text-xs font-medium text-brass transition-colors hover:bg-brass hover:text-obsidian"
                  >
                    <span>WhatsApp the Chamber →</span>
                  </a>
                </div>
              </div>

              <div className="border-t border-hairline-dark pt-6">
                <p className="docket-code text-brass">Official Channels</p>
                <div className="mt-3 flex flex-col gap-2.5 text-sm text-[#F5F2EB]/85">
                  <a
                    href="https://www.instagram.com/advocate.kanika/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 hover:text-brass"
                  >
                    <Instagram className="h-4 w-4 text-brass" />
                    <span>@advocate.kanika (Instagram)</span>
                  </a>
                  <a
                    href="https://youtube.com/@kanikabhardwajlawfirm6230"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 hover:text-brass"
                  >
                    <Youtube className="h-4 w-4 text-brass" />
                    <span>@kanikabhardwajlawfirm6230 (YouTube)</span>
                  </a>
                  <a
                    href="https://www.linkedin.com/in/kanika-bhardwaj-9582000415"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 hover:text-brass"
                  >
                    <Linkedin className="h-4 w-4 text-brass" />
                    <span>Kanika Bhardwaj (LinkedIn)</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Colophon & Embossed Seal */}
            <div className="mt-10 flex items-end justify-between border-t border-hairline-dark pt-6">
              <div className="space-y-2 text-[11px] text-[#F5F2EB]/55">
                <p>
                  © {new Date().getFullYear()} Chambers of Advocate Kanika
                  Bhardwaj.
                </p>
                <p className="max-w-xs text-[10px] leading-relaxed text-[#F5F2EB]/45">
                  BCI Rule 36: This website is strictly informational and does
                  not solicit work or advertise.
                </p>
                <div className="flex items-center gap-5 pt-1">
                  <button
                    type="button"
                    onClick={reopenDisclaimer}
                    className="cursor-pointer underline decoration-[#F5F2EB]/30 underline-offset-4 hover:text-brass"
                  >
                    BCI Rule 36 Disclosure
                  </button>
                  <Link
                    href="/admin"
                    className="underline decoration-[#F5F2EB]/30 underline-offset-4 hover:text-brass"
                  >
                    Chamber CRM
                  </Link>
                </div>
              </div>

              <ChamberSeal tone="light" scrubRotate={false} />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
