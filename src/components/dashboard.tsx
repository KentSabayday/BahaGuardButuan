"use client";

import { useEffect, useState, useCallback } from "react";
import { demoAlerts, demoCenters, demoReports } from "@/lib/demo-data";
import type { Alert, EvacuationCenter, FloodReport } from "@/lib/types";
import { ReportCard } from "./report-card";
import { EvacuationList } from "./evacuation-list";
import { StatusPill } from "./status-pill";
import { Activity, BellRing, LifeBuoy, RefreshCw, Waves } from "lucide-react";
import Link from "next/link";

const REFRESH_INTERVAL_MS = 30_000;

async function fetchJson<T>(url: string, fallback: T): Promise<T> {
  try {
    const res = await fetch(url, { cache: "no-store" });
    if (!res.ok) return fallback;
    return await res.json();
  } catch {
    return fallback;
  }
}

export function Dashboard() {
  const [reports, setReports] = useState<FloodReport[]>(demoReports);
  const [alerts, setAlerts] = useState<Alert[]>(demoAlerts);
  const [centers, setCenters] = useState<EvacuationCenter[]>(demoCenters);
  const [lastRefresh, setLastRefresh] = useState<string>("");
  const [mounted, setMounted] = useState(false);

  function refreshAll() {
    fetchJson<FloodReport[]>("/api/reports", demoReports).then(setReports);
    fetchJson<Alert[]>("/api/alerts", demoAlerts).then(setAlerts);
    fetchJson<EvacuationCenter[]>("/api/evacuation-centers", demoCenters).then(setCenters);
    setLastRefresh(new Date().toLocaleTimeString());
  }

  useEffect(() => {
    setMounted(true);
    refreshAll();
    const interval = setInterval(refreshAll, REFRESH_INTERVAL_MS);
    return () => clearInterval(interval);
  }, []);

  const active = reports.filter((report) => report.status !== "resolved").length;
  const high = reports.filter((report) => report.urgency === "high" && report.status !== "resolved").length;

  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <div className="flex flex-wrap items-end justify-between gap-5">
        <div>
          <p className="font-semibold text-cyanbrand">Community dashboard</p>
          <h1 className="mt-2 text-4xl font-black">Flood status overview</h1>
          <p className="mt-3 text-slate-300">Live reports, shelter readiness, and alerts for local action.</p>
        </div>
        <button
          onClick={refreshAll}
          className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-sm font-semibold text-slate-300 transition-colors hover:bg-white/10 hover:text-white"
        >
          <RefreshCw size={16} /> Refresh
        </button>
      </div>

      <section className="mt-8 grid gap-4 sm:grid-cols-2 md:grid-cols-4">
        <Metric icon={<Waves />} label="Active reports" value={active} />
        <Metric icon={<Activity />} label="High urgency" value={high} highlight={high > 0} />
        <Metric icon={<LifeBuoy />} label="Open centers" value={centers.filter(c => c.status !== "closed").length} />
        <Metric icon={<BellRing />} label="Alerts" value={alerts.length} />
      </section>

      <section className="mt-8 grid gap-6 lg:grid-cols-[1.25fr_0.75fr]">
        <div className="space-y-4">
          <div className="flex items-center justify-between rounded-3xl border border-white/10 bg-panel p-5">
            <h2 className="text-xl font-bold">Latest community reports</h2>
            <Link href="/reports" className="text-sm font-semibold text-cyanbrand transition-colors hover:text-white">View all →</Link>
          </div>
          {reports.length === 0 && (
            <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-8 text-center text-slate-400">No reports yet.</div>
          )}
          {reports.slice(0, 5).map((report) => <ReportCard key={report.id} report={report} />)}
        </div>
        <aside className="space-y-5">
          <div className="rounded-3xl border border-cyanbrand/20 bg-cyanbrand/10 p-5">
            <h2 className="font-bold">Active alerts</h2>
            <div className="mt-4 space-y-3">
              {alerts.length === 0 && <p className="text-sm text-slate-300">No active alerts.</p>}
              {alerts.map((alert) => (
                <div key={alert.id} className="animate-fade-in rounded-2xl bg-night/50 p-4">
                  <div className="flex items-start justify-between gap-2"><b>{alert.title}</b><StatusPill value={alert.severity} /></div>
                  <p className="mt-2 text-sm text-slate-300">{alert.message}</p>
                  {alert.barangay && <p className="mt-2 text-xs text-slate-400">📍 {alert.barangay}</p>}
                </div>
              ))}
            </div>
          </div>
          <div className="flex items-center justify-between rounded-3xl border border-white/10 bg-panel p-5">
            <h2 className="font-bold">Evacuation centers</h2>
            <Link href="/evacuation" className="text-sm font-semibold text-cyanbrand transition-colors hover:text-white">View all →</Link>
          </div>
          <EvacuationList centers={centers} />
        </aside>
      </section>

      {mounted && <p className="mt-6 text-right text-xs text-slate-500">Last refreshed: {lastRefresh} · Auto-refreshes every 30s</p>}
    </main>
  );
}

function Metric({ icon, label, value, highlight }: { icon: React.ReactNode; label: string; value: number; highlight?: boolean }) {
  return (
    <div className={`rounded-3xl border p-5 ${highlight ? "animate-pulse-ring border-red-400/30 bg-red-500/10" : "border-white/10 bg-white/[0.04]"}`}>
      <div className="text-cyanbrand">{icon}</div>
      <p className="mt-4 text-3xl font-black">{value}</p>
      <p className="text-sm text-slate-300">{label}</p>
    </div>
  );
}
