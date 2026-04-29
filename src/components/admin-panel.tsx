"use client";

import { FormEvent, useEffect, useState } from "react";
import { toast } from "sonner";
import { demoReports } from "@/lib/demo-data";
import type { FloodReport } from "@/lib/types";
import { StatusPill } from "./status-pill";
import { prettyWaterLevel } from "@/lib/utils";
import { CheckCircle, ShieldCheck, Clock, MapPinned } from "lucide-react";
import { formatDistanceToNow } from "date-fns";

async function fetchReports(): Promise<FloodReport[]> {
  try {
    const res = await fetch("/api/reports", { cache: "no-store" });
    if (!res.ok) return demoReports;
    return await res.json();
  } catch {
    return demoReports;
  }
}

export function AdminPanel() {
  const [alertLoading, setAlertLoading] = useState(false);
  const [reports, setReports] = useState<FloodReport[]>([]);
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  useEffect(() => {
    fetchReports().then(setReports);
  }, []);

  async function submitAlert(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setAlertLoading(true);
    const payload = Object.fromEntries(new FormData(event.currentTarget).entries());
    try {
      const res = await fetch("/api/alerts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error("Could not post alert");
      toast.success("Alert posted successfully.");
      event.currentTarget.reset();
    } catch {
      toast.info("Demo mode: alert preview created. Connect Supabase to save it.");
      event.currentTarget.reset();
    } finally {
      setAlertLoading(false);
    }
  }

  async function updateReportStatus(reportId: string, newStatus: "verified" | "resolved") {
    setUpdatingId(reportId);
    try {
      const res = await fetch(`/api/reports/${reportId}/status`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });
      if (!res.ok) throw new Error("Could not update status");
      setReports((prev) => prev.map((r) => r.id === reportId ? { ...r, status: newStatus } : r));
      toast.success(`Report marked as ${newStatus}.`);
    } catch {
      setReports((prev) => prev.map((r) => r.id === reportId ? { ...r, status: newStatus } : r));
      toast.info(`Demo mode: report shown as ${newStatus} locally.`);
    } finally {
      setUpdatingId(null);
    }
  }

  const activeReports = reports.filter((r) => r.status !== "resolved");
  const resolvedReports = reports.filter((r) => r.status === "resolved");

  return (
    <div className="space-y-8">
      {/* Alert posting form */}
      <div className="grid gap-6 lg:grid-cols-[1fr_0.8fr]">
        <form onSubmit={submitAlert} className="rounded-[2rem] border border-white/10 bg-panel p-6">
          <h2 className="text-2xl font-bold">Post community alert</h2>
          <label className="mt-5 block space-y-2 text-sm font-semibold text-slate-200">Title
            <input name="title" required className="w-full rounded-2xl px-4 py-3" placeholder="Example: Avoid flooded road" />
          </label>
          <label className="mt-5 block space-y-2 text-sm font-semibold text-slate-200">Barangay
            <input name="barangay" className="w-full rounded-2xl px-4 py-3" placeholder="Leave blank for citywide" />
          </label>
          <label className="mt-5 block space-y-2 text-sm font-semibold text-slate-200">Severity
            <select name="severity" className="w-full rounded-2xl px-4 py-3">
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </label>
          <label className="mt-5 block space-y-2 text-sm font-semibold text-slate-200">Message
            <textarea name="message" rows={5} required className="w-full rounded-2xl px-4 py-3" placeholder="Safety instruction, evacuation info, route warning..." />
          </label>
          <button disabled={alertLoading} className="mt-6 rounded-full bg-cyanbrand px-6 py-3 font-bold text-night transition-colors hover:bg-white disabled:opacity-60">{alertLoading ? "Posting..." : "Post alert"}</button>
        </form>
        <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-6">
          <h2 className="text-2xl font-bold">Responder workflow</h2>
          <ol className="mt-5 space-y-4 text-slate-300">
            <li><b className="text-white">1. Monitor</b> new resident reports by barangay and urgency.</li>
            <li><b className="text-white">2. Verify</b> with a barangay watcher or photo evidence.</li>
            <li><b className="text-white">3. Alert</b> residents with clear route and shelter instructions.</li>
            <li><b className="text-white">4. Resolve</b> reports when roads become passable.</li>
          </ol>
        </div>
      </div>

      {/* Report management */}
      <section className="rounded-[2rem] border border-white/10 bg-panel p-6">
        <h2 className="text-2xl font-bold">Manage flood reports</h2>
        <p className="mt-2 text-sm text-slate-300">Review reports, verify conditions, and mark as resolved when roads are clear.</p>

        {activeReports.length === 0 && resolvedReports.length === 0 && (
          <p className="mt-6 text-center text-slate-400">No reports to manage.</p>
        )}

        {activeReports.length > 0 && (
          <div className="mt-6 space-y-4">
            <h3 className="text-lg font-semibold text-amber-200">Active reports ({activeReports.length})</h3>
            {activeReports.map((report) => (
              <article key={report.id} className="animate-fade-in rounded-2xl border border-white/10 bg-white/[0.04] p-5">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h4 className="text-lg font-bold">{report.barangay}</h4>
                    <p className="mt-1 flex items-center gap-2 text-sm text-slate-300"><MapPinned size={14} />{report.street}</p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <StatusPill value={report.urgency} />
                    <StatusPill value={report.status} />
                  </div>
                </div>
                <p className="mt-3 text-sm text-slate-300">Water level: <b className="text-white">{prettyWaterLevel(report.water_level)}</b></p>
                <p className="mt-2 leading-7 text-slate-200">{report.notes}</p>
                <div className="mt-4 flex flex-wrap items-center gap-3">
                  <p className="flex items-center gap-2 text-xs text-slate-400"><Clock size={14} />{formatDistanceToNow(new Date(report.created_at), { addSuffix: true })}</p>
                  <div className="ml-auto flex gap-2">
                    {report.status === "new" && (
                      <button
                        disabled={updatingId === report.id}
                        onClick={() => updateReportStatus(report.id, "verified")}
                        className="inline-flex items-center gap-2 rounded-full border border-amber-300/40 bg-amber-500/15 px-4 py-2 text-sm font-semibold text-amber-100 transition-colors hover:bg-amber-500/30 disabled:opacity-50"
                      >
                        <ShieldCheck size={16} />Verify
                      </button>
                    )}
                    {(report.status === "new" || report.status === "verified") && (
                      <button
                        disabled={updatingId === report.id}
                        onClick={() => updateReportStatus(report.id, "resolved")}
                        className="inline-flex items-center gap-2 rounded-full border border-emerald-300/40 bg-emerald-500/15 px-4 py-2 text-sm font-semibold text-emerald-100 transition-colors hover:bg-emerald-500/30 disabled:opacity-50"
                      >
                        <CheckCircle size={16} />Resolve
                      </button>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {resolvedReports.length > 0 && (
          <div className="mt-6 space-y-4">
            <h3 className="text-lg font-semibold text-emerald-300">Resolved ({resolvedReports.length})</h3>
            {resolvedReports.map((report) => (
              <article key={report.id} className="rounded-2xl border border-white/5 bg-white/[0.02] p-5 opacity-70">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h4 className="font-bold">{report.barangay}</h4>
                    <p className="mt-1 flex items-center gap-2 text-sm text-slate-400"><MapPinned size={14} />{report.street}</p>
                  </div>
                  <StatusPill value={report.status} />
                </div>
                <p className="mt-2 text-sm text-slate-400">{report.notes}</p>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
