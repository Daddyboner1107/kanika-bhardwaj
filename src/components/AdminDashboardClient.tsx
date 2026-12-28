"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  Clock,
  Database,
  Lock,
  LogOut,
  MessageSquarePlus,
  RefreshCw,
  Search,
  Send,
  X,
} from "lucide-react";
import type { LeadDTO, LeadStats } from "@/lib/lead-store";
import type { LeadSource, LeadStatus } from "@/lib/validations";

const STATUS_OPTIONS: LeadStatus[] = [
  "NEW",
  "CONTACTED",
  "BOOKED",
  "CONVERTED",
  "CLOSED",
];

const SOURCE_OPTIONS: LeadSource[] = [
  "WEBSITE",
  "INSTAGRAM",
  "WHATSAPP",
  "YOUTUBE",
  "MANUAL",
];

const SOURCE_BADGE_STYLES: Record<LeadSource, string> = {
  WEBSITE: "border-obsidian/30 bg-obsidian text-alabaster",
  INSTAGRAM: "border-amber-700/30 bg-amber-50 text-amber-900",
  WHATSAPP: "border-emerald-700/30 bg-emerald-50 text-emerald-900",
  YOUTUBE: "border-rose-700/30 bg-rose-50 text-rose-900",
  MANUAL: "border-hairline bg-alabaster-dark text-ink",
};

const STATUS_COLORS: Record<LeadStatus, string> = {
  NEW: "border-brass bg-brass/15 text-obsidian",
  CONTACTED: "border-sky-700/30 bg-sky-50 text-sky-900",
  BOOKED: "border-indigo-700/30 bg-indigo-50 text-indigo-900",
  CONVERTED: "border-emerald-700/30 bg-emerald-50 text-emerald-900",
  CLOSED: "border-hairline bg-alabaster-dark text-ink-muted",
};

function formatDateTime(iso: string) {
  return new Date(iso).toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function AdminDashboardClient() {
  const [authorized, setAuthorized] = useState<boolean | null>(null);
  const [tokenInput, setTokenInput] = useState("");
  const [authError, setAuthError] = useState<string | null>(null);

  const [leads, setLeads] = useState<LeadDTO[]>([]);
  const [stats, setStats] = useState<LeadStats | null>(null);
  const [loading, setLoading] = useState(false);

  const [statusFilter, setStatusFilter] = useState<LeadStatus | "ALL">("ALL");
  const [sourceFilter, setSourceFilter] = useState<LeadSource | "ALL">("ALL");
  const [searchQuery, setSearchQuery] = useState("");

  const [selectedLead, setSelectedLead] = useState<LeadDTO | null>(null);
  const [noteInput, setNoteInput] = useState("");
  const [savingId, setSavingId] = useState<string | null>(null);

  const fetchLeads = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (statusFilter !== "ALL") params.set("status", statusFilter);
      if (sourceFilter !== "ALL") params.set("source", sourceFilter);
      if (searchQuery.trim()) params.set("search", searchQuery.trim());

      const res = await fetch(`/api/leads?${params.toString()}`, {
        cache: "no-store",
      });
      if (res.status === 401) {
        setAuthorized(false);
        return;
      }
      if (!res.ok) return;

      const data = await res.json();
      setAuthorized(true);
      setLeads(data.leads ?? []);
      setStats(data.stats ?? null);

      setSelectedLead((prev) =>
        prev ? (data.leads ?? []).find((l: LeadDTO) => l.id === prev.id) ?? null : null
      );
    } finally {
      setLoading(false);
    }
  }, [statusFilter, sourceFilter, searchQuery]);

  useEffect(() => {
    fetchLeads();
  }, [fetchLeads]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    const res = await fetch("/api/admin/auth", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token: tokenInput }),
    });
    if (!res.ok) {
      setAuthError("Invalid Chamber access token.");
      return;
    }
    setTokenInput("");
    setAuthorized(true);
    fetchLeads();
  };

  const handleLogout = async () => {
    await fetch("/api/admin/auth", { method: "DELETE" });
    setAuthorized(false);
    setLeads([]);
    setStats(null);
    setSelectedLead(null);
  };

  const handleStatusChange = async (leadId: string, newStatus: LeadStatus) => {
    setSavingId(leadId);
    try {
      const res = await fetch(`/api/leads/${leadId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });
      if (res.ok) {
        await fetchLeads();
      }
    } finally {
      setSavingId(null);
    }
  };

  const handleAddNote = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedLead || !noteInput.trim()) return;
    setSavingId(selectedLead.id);
    try {
      const res = await fetch(`/api/leads/${selectedLead.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ note: noteInput.trim() }),
      });
      if (res.ok) {
        setNoteInput("");
        await fetchLeads();
      }
    } finally {
      setSavingId(null);
    }
  };

  if (authorized === false) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-alabaster px-4">
        <div className="w-full max-w-md border border-hairline bg-white p-8 shadow-lg">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-brass-muted">
            <Lock className="h-4 w-4" />
            <span>Chamber Desk Access</span>
          </div>
          <h1 className="mt-3 font-serif text-3xl font-medium text-obsidian">
            Advocate Kanika Bhardwaj CRM
          </h1>
          <p className="mt-2 text-xs leading-relaxed text-ink-muted">
            Enter your Chamber CRM access token to manage consultation leads
            across Website, Instagram, WhatsApp, and YouTube.
          </p>

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted">
                Access Token
              </label>
              <input
                type="password"
                required
                value={tokenInput}
                onChange={(e) => setTokenInput(e.target.value)}
                placeholder="Enter ADMIN_API_TOKEN"
                className="mt-1.5 w-full border border-hairline bg-alabaster/40 px-4 py-3 text-sm text-obsidian outline-none focus:border-obsidian"
              />
            </div>

            {authError && (
              <p className="text-xs text-red-700">{authError}</p>
            )}

            <button
              type="submit"
              className="w-full cursor-pointer bg-obsidian py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-alabaster transition-colors hover:bg-brass hover:text-obsidian"
            >
              Unlock Chamber CRM
            </button>
          </form>

          <div className="mt-6 border-t border-hairline pt-4 text-[11px] text-ink-muted">
            <p>
              Local dev default token:{" "}
              <code className="bg-alabaster px-1.5 py-0.5 text-obsidian">
                kb-chamber-admin-dev-token-2026
              </code>
            </p>
            <Link
              href="/"
              className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-obsidian underline underline-offset-4"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Return to Public Chamber
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-alabaster text-ink">
      {/* Top Bar */}
      <header className="border-b border-hairline-dark bg-obsidian text-alabaster">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] text-alabaster/70 hover:text-brass"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Public Site</span>
            </Link>
            <span className="h-4 w-px bg-hairline-dark" />
            <span className="font-serif text-xl font-medium tracking-tight">
              Chamber Lead CRM
            </span>
          </div>

          <div className="flex items-center gap-3">
            {stats && (
              <span className="hidden items-center gap-1.5 border border-hairline-dark px-3 py-1 text-[11px] uppercase tracking-[0.14em] text-alabaster/70 sm:inline-flex">
                <Database className="h-3 w-3 text-brass" />
                {stats.storageMode === "postgresql"
                  ? "PostgreSQL"
                  : "Memory Seed Mode"}
              </span>
            )}
            <button
              type="button"
              onClick={fetchLeads}
              className="inline-flex cursor-pointer items-center gap-1.5 border border-hairline-dark px-3 py-1.5 text-xs text-alabaster/80 hover:border-brass hover:text-brass"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`}
              />
              <span className="hidden sm:inline">Refresh</span>
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex cursor-pointer items-center gap-1.5 border border-hairline-dark px-3 py-1.5 text-xs text-alabaster/80 hover:border-red-400 hover:text-red-300"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Lock</span>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-5 py-8 sm:px-8">
        {/* KPI Strip */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="border border-hairline bg-white p-6">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-ink-muted">
              Total Leads
            </p>
            <p className="mt-2 font-serif text-4xl font-semibold text-obsidian">
              {stats?.total ?? "—"}
            </p>
          </div>
          <div className="border border-hairline bg-white p-6">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-ink-muted">
              New Today
            </p>
            <p className="mt-2 font-serif text-4xl font-semibold text-brass-muted">
              {stats?.newToday ?? "—"}
            </p>
          </div>
          <div className="border border-hairline bg-white p-6 sm:col-span-2">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-ink-muted">
              Leads By Omnichannel Source
            </p>
            <div className="mt-3 flex flex-wrap gap-3">
              {SOURCE_OPTIONS.map((src) => (
                <div
                  key={src}
                  className="flex items-center gap-2 border border-hairline bg-alabaster/60 px-3 py-1.5 text-xs"
                >
                  <span className="font-semibold text-obsidian">{src}</span>
                  <span className="text-brass-muted">
                    {stats?.bySource[src] ?? 0}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="mt-8 flex flex-col gap-3 border border-hairline bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search client name, phone, city, or matter..."
              className="w-full border border-hairline bg-alabaster/40 py-2.5 pl-10 pr-4 text-sm text-obsidian outline-none focus:border-obsidian"
            />
          </div>

          <div className="flex flex-wrap gap-3">
            <select
              value={statusFilter}
              onChange={(e) =>
                setStatusFilter(e.target.value as LeadStatus | "ALL")
              }
              className="border border-hairline bg-alabaster/40 px-3.5 py-2.5 text-xs font-medium uppercase tracking-[0.12em] text-obsidian outline-none focus:border-obsidian"
            >
              <option value="ALL">All Statuses</option>
              {STATUS_OPTIONS.map((st) => (
                <option key={st} value={st}>
                  {st}
                </option>
              ))}
            </select>

            <select
              value={sourceFilter}
              onChange={(e) =>
                setSourceFilter(e.target.value as LeadSource | "ALL")
              }
              className="border border-hairline bg-alabaster/40 px-3.5 py-2.5 text-xs font-medium uppercase tracking-[0.12em] text-obsidian outline-none focus:border-obsidian"
            >
              <option value="ALL">All Sources</option>
              {SOURCE_OPTIONS.map((src) => (
                <option key={src} value={src}>
                  {src}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Leads Table */}
        <div className="mt-6 overflow-x-auto border border-hairline bg-white">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-hairline bg-alabaster/70 text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-muted">
                <th className="px-5 py-4">Client &amp; City</th>
                <th className="px-5 py-4">Practice / Urgency</th>
                <th className="px-5 py-4">Source</th>
                <th className="px-5 py-4">Mode</th>
                <th className="px-5 py-4">Status</th>
                <th className="px-5 py-4">Logged</th>
                <th className="px-5 py-4 text-right">Timeline</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-hairline">
              {leads.length === 0 ? (
                <tr>
                  <td
                    colSpan={7}
                    className="px-5 py-12 text-center text-sm text-ink-muted"
                  >
                    {loading
                      ? "Loading chamber leads..."
                      : "No leads match the current filters."}
                  </td>
                </tr>
              ) : (
                leads.map((lead) => (
                  <tr
                    key={lead.id}
                    className="transition-colors hover:bg-alabaster/45"
                  >
                    <td className="px-5 py-4">
                      <p className="font-medium text-obsidian">{lead.name}</p>
                      <p className="mt-0.5 text-xs text-ink-muted">
                        {lead.phone} · {lead.city}
                      </p>
                    </td>
                    <td className="px-5 py-4">
                      <p className="text-xs font-medium text-ink">
                        {lead.matterCategory}
                      </p>
                      <p className="mt-0.5 text-[11px] uppercase tracking-wider text-brass-muted">
                        {lead.urgency.replace("_", " ")}
                      </p>
                    </td>
                    <td className="px-5 py-4">
                      <span
                        className={`inline-block border px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] ${
                          SOURCE_BADGE_STYLES[lead.source]
                        }`}
                      >
                        {lead.source}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-xs uppercase tracking-wider text-ink-muted">
                      {lead.preferredMode}
                    </td>
                    <td className="px-5 py-4">
                      <select
                        value={lead.status}
                        disabled={savingId === lead.id}
                        onChange={(e) =>
                          handleStatusChange(
                            lead.id,
                            e.target.value as LeadStatus
                          )
                        }
                        className={`cursor-pointer border px-2.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] outline-none ${
                          STATUS_COLORS[lead.status]
                        }`}
                      >
                        {STATUS_OPTIONS.map((st) => (
                          <option key={st} value={st}>
                            {st}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="px-5 py-4 text-xs text-ink-muted">
                      {formatDateTime(lead.createdAt)}
                    </td>
                    <td className="px-5 py-4 text-right">
                      <button
                        type="button"
                        onClick={() => setSelectedLead(lead)}
                        className="cursor-pointer border border-hairline px-3 py-1.5 text-xs font-medium text-obsidian transition-colors hover:border-obsidian hover:bg-obsidian hover:text-alabaster"
                      >
                        Inspect ({lead.events.length})
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </main>

      {/* Lead Timeline Drawer */}
      <AnimatePresence>
        {selectedLead && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedLead(null)}
            className="fixed inset-0 z-50 flex justify-end bg-obsidian/60 backdrop-blur-xs"
          >
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="flex h-full w-full max-w-lg flex-col overflow-y-auto border-l border-hairline bg-alabaster p-7 shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-hairline pb-4">
                <div>
                  <span
                    className={`inline-block border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] ${
                      SOURCE_BADGE_STYLES[selectedLead.source]
                    }`}
                  >
                    {selectedLead.source}
                  </span>
                  <h2 className="mt-2 font-serif text-3xl font-medium text-obsidian">
                    {selectedLead.name}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedLead(null)}
                  className="inline-flex h-9 w-9 cursor-pointer items-center justify-center border border-hairline text-obsidian hover:border-obsidian"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-5 space-y-2 border-b border-hairline pb-5 text-xs text-ink-muted">
                <p>
                  <strong className="text-ink">Phone:</strong>{" "}
                  {selectedLead.phone}
                </p>
                {selectedLead.email && (
                  <p>
                    <strong className="text-ink">Email:</strong>{" "}
                    {selectedLead.email}
                  </p>
                )}
                <p>
                  <strong className="text-ink">City:</strong>{" "}
                  {selectedLead.city} ·{" "}
                  <strong className="text-ink">Mode:</strong>{" "}
                  {selectedLead.preferredMode}
                </p>
                <p>
                  <strong className="text-ink">Matter:</strong>{" "}
                  {selectedLead.matterCategory}
                </p>
                <div className="mt-3 border border-hairline bg-white p-3.5 text-sm leading-relaxed text-ink">
                  {selectedLead.summary}
                </div>
              </div>

              {/* Add Chamber Note */}
              <form onSubmit={handleAddNote} className="mt-5">
                <label className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-brass-muted">
                  <MessageSquarePlus className="h-3.5 w-3.5" />
                  <span>Add Chamber Note</span>
                </label>
                <div className="mt-2 flex gap-2">
                  <input
                    type="text"
                    value={noteInput}
                    onChange={(e) => setNoteInput(e.target.value)}
                    placeholder="e.g., Conflict check clear; slot offered for Friday"
                    className="flex-1 border border-hairline bg-white px-3.5 py-2.5 text-xs text-obsidian outline-none focus:border-obsidian"
                  />
                  <button
                    type="submit"
                    disabled={savingId === selectedLead.id || !noteInput.trim()}
                    className="inline-flex cursor-pointer items-center gap-1.5 bg-obsidian px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-alabaster hover:bg-brass hover:text-obsidian disabled:opacity-50"
                  >
                    <Send className="h-3.5 w-3.5" />
                    <span>Log</span>
                  </button>
                </div>
              </form>

              {/* Event Audit Timeline */}
              <div className="mt-7">
                <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-ink-muted">
                  Audit &amp; Interaction Timeline
                </h3>
                <div className="mt-4 space-y-4 border-l border-brass/50 pl-4">
                  {selectedLead.events.map((evt) => (
                    <div key={evt.id} className="relative">
                      <span className="absolute -left-[21px] top-1.5 h-2.5 w-2.5 rounded-full border border-brass bg-alabaster" />
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold uppercase tracking-wider text-obsidian">
                          {evt.type}
                        </span>
                        <span className="inline-flex items-center gap-1 text-[11px] text-ink-muted">
                          <Clock className="h-3 w-3" />
                          {formatDateTime(evt.createdAt)}
                        </span>
                      </div>
                      <pre className="mt-1.5 overflow-x-auto border border-hairline bg-white p-2.5 text-[11px] text-ink-muted">
                        {JSON.stringify(evt.payload, null, 2)}
                      </pre>
                    </div>
                  ))}
                </div>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
