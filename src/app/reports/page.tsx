"use client";

import { useEffect, useState } from "react";
import { demoReports } from "@/lib/demo-data";
import type { FloodReport } from "@/lib/types";
import { ReportCard } from "@/components/report-card";

async function fetchReports(): Promise<FloodReport[]> {
  try {
    const res = await fetch("/api/reports", { cache: "no-store" });
    if (!res.ok) return demoReports;
    return await res.json();
  } catch {
    return demoReports;
  }
}

export default function ReportsPage() {
  const [reports, setReports] = useState<FloodReport[]>(demoReports);

  useEffect(() => {
    fetchReports().then(setReports);
  }, []);

  const active = reports.filter((r) => r.status !== "resolved");
  const resolved = reports.filter((r) => r.status === "resolved");

  return (
    <main className="mx-auto max-w-4xl px-4 py-10">
      <p className="font-semibold text-cyanbrand">Community reports</p>
      <h1 className="mt-2 text-4xl font-black">Flood reports</h1>
      <p className="mt-3 text-slate-300">Live flood reports from Butuan City residents. Reports are fetched from the database when Supabase is connected.</p>

      {active.length > 0 && (
        <section className="mt-8">
          <h2 className="mb-4 text-xl font-bold">Active reports ({active.length})</h2>
          <div className="space-y-4">
            {active.map((report) => <ReportCard key={report.id} report={report} />)}
          </div>
        </section>
      )}

      {resolved.length > 0 && (
        <section className="mt-8">
          <h2 className="mb-4 text-xl font-bold text-emerald-300">Resolved ({resolved.length})</h2>
          <div className="space-y-4">
            {resolved.map((report) => <ReportCard key={report.id} report={report} />)}
          </div>
        </section>
      )}

      {reports.length === 0 && (
        <div className="mt-12 rounded-3xl border border-white/10 bg-panel p-8 text-center">
          <p className="text-lg text-slate-300">No flood reports yet. Be the first to submit one.</p>
        </div>
      )}
    </main>
  );
}
