"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Loader2, MessageSquare, X } from "lucide-react";

const TRIAGE_OPTIONS = [
  { label: "Family", matter: "Matrimonial & Family Law" },
  { label: "Bail / FIR", matter: "Criminal Defence & Bail [BNSS]" },
  { label: "Property", matter: "Civil & Property Disputes" },
  { label: "Notice", matter: "Advisory & Corporate" },
];

export function FloatingTriageWidget() {
  const [open, setOpen] = useState(false);
  const [selectedMatter, setSelectedMatter] = useState(
    TRIAGE_OPTIONS[0].matter
  );
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [note, setNote] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [refId, setRefId] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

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
          city: "New Delhi",
          matterCategory: selectedMatter,
          urgency: selectedMatter.includes("Bail") ? "IMMEDIATE" : "THIS_WEEK",
          preferredMode: "PHONE",
          summary: note.trim() || `Quick triage inquiry: ${selectedMatter}`,
          source: "WEBSITE",
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || "Please check your name, phone, and note.");
        return;
      }

      setRefId(data.lead?.id ?? "LOGGED");
    } catch {
      setErrorMsg("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed bottom-5 right-5 z-[78]">
      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Ask Chamber Triage"
            initial={{ opacity: 0, y: 14, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            transition={{ duration: 0.22 }}
            className="mb-3 w-[min(360px,calc(100vw-2.5rem))] border border-brass/45 bg-[#0E1014] p-5 text-[#F5F2EB] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-hairline-dark pb-3">
              <div>
                <p className="docket-code text-[10px] text-brass">
                  Chamber Desk Triage
                </p>
                <p className="font-serif text-xl text-[#F5F2EB]">Ask Chamber</p>
              </div>
              <button
                type="button"
                aria-label="Close triage"
                onClick={() => setOpen(false)}
                className="inline-flex h-7 w-7 cursor-pointer items-center justify-center border border-hairline-dark text-[#F5F2EB]/70 hover:border-brass hover:text-[#F5F2EB]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            <p className="mt-3 border-l-2 border-brass pl-2.5 text-[11px] leading-relaxed text-[#F5F2EB]/70">
              This routes your inquiry to the chamber; it does not provide legal
              advice.
            </p>

            {refId ? (
              <div className="mt-5 py-4 text-center">
                <CheckCircle2 className="mx-auto h-9 w-9 text-brass" />
                <p className="mt-3 font-serif text-2xl text-[#F5F2EB]">
                  Routed to Chamber Desk
                </p>
                <p className="docket-code mt-2 text-[10px] text-brass">
                  REF: {refId}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setRefId(null);
                    setName("");
                    setPhone("");
                    setNote("");
                  }}
                  className="docket-code mt-5 cursor-pointer border border-hairline-dark px-4 py-2 text-[10px] text-[#F5F2EB] hover:border-brass"
                >
                  New Routing
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-4 space-y-3">
                <div className="grid grid-cols-2 gap-1.5">
                  {TRIAGE_OPTIONS.map((opt) => {
                    const active = selectedMatter === opt.matter;
                    return (
                      <button
                        key={opt.label}
                        type="button"
                        onClick={() => setSelectedMatter(opt.matter)}
                        className={`docket-code cursor-pointer border py-2 text-[10px] transition-colors ${
                          active
                            ? "border-brass bg-brass text-obsidian"
                            : "border-hairline-dark bg-[#0A0B0D] text-[#F5F2EB]/75 hover:border-brass/60"
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>

                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name *"
                  className="w-full border border-hairline-dark bg-[#0A0B0D] px-3 py-2 text-xs text-[#F5F2EB] outline-none focus:border-brass"
                />
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Phone / WhatsApp *"
                  className="w-full border border-hairline-dark bg-[#0A0B0D] px-3 py-2 text-xs text-[#F5F2EB] outline-none focus:border-brass"
                />
                <textarea
                  required
                  rows={2}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Brief summary (min 10 chars) *"
                  className="w-full border border-hairline-dark bg-[#0A0B0D] px-3 py-2 text-xs text-[#F5F2EB] outline-none focus:border-brass"
                />

                {errorMsg && (
                  <p className="text-[11px] text-red-300">{errorMsg}</p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="docket-code flex w-full cursor-pointer items-center justify-center gap-2 bg-brass py-2.5 text-[10px] text-obsidian hover:bg-[#F5F2EB] disabled:opacity-60"
                >
                  {submitting && (
                    <Loader2 className="h-3 w-3 animate-spin" />
                  )}
                  <span>Route to Chamber →</span>
                </button>
              </form>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        className="docket-code inline-flex cursor-pointer items-center gap-2.5 rounded-full border border-brass bg-obsidian/95 px-5 py-3 text-[10px] text-brass shadow-2xl transition-colors hover:bg-brass hover:text-obsidian"
      >
        <MessageSquare className="h-3.5 w-3.5" />
        <span>Ask Chamber</span>
      </button>
    </div>
  );
}
