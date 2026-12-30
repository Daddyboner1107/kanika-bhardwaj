"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Loader2, X } from "lucide-react";
import { PRACTICE_AREAS } from "@/data/chamberData";
import type { ConsultationMode, UrgencyLevel } from "@/lib/validations";
import { useScrollLock } from "@/components/motion/useScrollLock";

interface ConsultationDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  preselectedMatter?: string;
  prefilledSummary?: string;
}

const MATTER_OPTIONS = [
  ...PRACTICE_AREAS.map((p) => p.title),
  "General Legal Notice / Other",
];

export function ConsultationDrawer({
  isOpen,
  onClose,
  preselectedMatter,
  prefilledSummary,
}: ConsultationDrawerProps) {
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
  const [summary, setSummary] = useState(prefilledSummary || "");

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedLeadId, setSubmittedLeadId] = useState<string | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  useScrollLock(isOpen);

  useEffect(() => {
    if (preselectedMatter) {
      setMatterCategory(preselectedMatter);
      setSubmittedLeadId(null);
    }
  }, [preselectedMatter]);

  useEffect(() => {
    if (prefilledSummary !== undefined) {
      setSummary(prefilledSummary);
      setSubmittedLeadId(null);
    }
  }, [prefilledSummary]);

  useEffect(() => {
    if (!isOpen) return;
    closeBtnRef.current?.focus();
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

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
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Chamber Consultation Drawer"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[85] flex justify-end bg-[rgba(8,9,11,0.78)] backdrop-blur-xl"
        >
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="flex h-full w-full max-w-xl flex-col justify-between overflow-y-auto border-l border-brass/35 bg-[#0E1014] p-7 text-[#F5F2EB] shadow-2xl sm:p-10"
          >
            <div>
              <div className="flex items-center justify-between border-b border-hairline-dark pb-4">
                <div>
                  <span className="docket-code text-[10px] text-brass">
                    Chamber Consultation Drawer
                  </span>
                  <h2 className="mt-1 font-serif text-3xl font-normal text-[#F5F2EB]">
                    Submit a Case Brief
                  </h2>
                </div>
                <button
                  ref={closeBtnRef}
                  type="button"
                  aria-label="Close consultation drawer"
                  onClick={onClose}
                  className="inline-flex h-9 w-9 cursor-pointer items-center justify-center border border-hairline-dark text-[#F5F2EB]/75 hover:border-brass hover:text-[#F5F2EB]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {submittedLeadId ? (
                <div className="mt-10 border border-brass/45 bg-obsidian/80 p-8 text-center">
                  <CheckCircle2 className="mx-auto h-10 w-10 text-brass" />
                  <h3 className="mt-4 font-serif text-3xl text-[#F5F2EB]">
                    Case Brief Logged
                  </h3>
                  <p className="mx-auto mt-2 max-w-sm text-sm text-[#F5F2EB]/75">
                    Thank you, <strong className="text-[#F5F2EB]">{name}</strong>.
                    Your inquiry regarding{" "}
                    <strong className="text-[#F5F2EB]">{matterCategory}</strong>{" "}
                    is queued for conflict check.
                  </p>
                  <p className="docket-code mx-auto mt-5 inline-block border border-hairline-dark px-4 py-2 text-brass">
                    DOCKET REF: {submittedLeadId}
                  </p>
                  <div className="mt-6 flex justify-center gap-3">
                    <button
                      type="button"
                      onClick={resetForm}
                      className="docket-code cursor-pointer border border-hairline-dark px-4 py-2.5 text-[#F5F2EB] hover:border-brass"
                    >
                      New Brief
                    </button>
                    <button
                      type="button"
                      onClick={onClose}
                      className="docket-code cursor-pointer bg-brass px-5 py-2.5 text-obsidian"
                    >
                      Done
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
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
                        City / Jurisdiction *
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
                                : "border-hairline-dark bg-[#0A0B0D] text-[#F5F2EB]/75"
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
                                : "border-hairline-dark bg-[#0A0B0D] text-[#F5F2EB]/75"
                            }`}
                          >
                            {m.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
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

                  <div>
                    <label className="docket-code block text-[10px] text-[#F5F2EB]/70">
                      Brief Summary *
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={summary}
                      onChange={(e) => setSummary(e.target.value)}
                      placeholder="Briefly describe your matter, court/police station (if any), and dates."
                      className="mt-1.5 w-full border border-hairline-dark bg-[#0A0B0D] px-3.5 py-2.5 text-sm text-[#F5F2EB] outline-none focus:border-brass"
                    />
                  </div>

                  {errorMsg && (
                    <p className="border border-red-500/40 bg-red-950/50 px-3.5 py-2 text-xs text-red-200">
                      {errorMsg}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="docket-code flex w-full cursor-pointer items-center justify-center gap-2 bg-brass py-4 text-obsidian transition-colors hover:bg-[#F5F2EB] disabled:opacity-60"
                  >
                    {submitting && (
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    )}
                    <span>
                      {submitting ? "Logging Brief..." : "Submit Case Brief →"}
                    </span>
                  </button>
                </form>
              )}
            </div>

            <p className="mt-6 border-t border-hairline-dark pt-4 text-[11px] leading-relaxed text-[#F5F2EB]/55">
              BCI Rule 36: Submitting an inquiry does not establish an
              advocate–client relationship until confirmed by the Chamber.
            </p>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
