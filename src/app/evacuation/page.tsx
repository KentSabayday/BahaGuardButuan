"use client";

import { useEffect, useState } from "react";
import { demoCenters } from "@/lib/demo-data";
import type { EvacuationCenter } from "@/lib/types";
import { EvacuationList } from "@/components/evacuation-list";
import { LifeBuoy } from "lucide-react";

async function fetchCenters(): Promise<EvacuationCenter[]> {
  try {
    const res = await fetch("/api/evacuation-centers", { cache: "no-store" });
    if (!res.ok) return demoCenters;
    return await res.json();
  } catch {
    return demoCenters;
  }
}

export default function EvacuationPage() {
  const [centers, setCenters] = useState<EvacuationCenter[]>(demoCenters);

  useEffect(() => {
    fetchCenters().then(setCenters);
  }, []);

  const open = centers.filter((c) => c.status === "open").length;
  const nearCap = centers.filter((c) => c.status === "near_capacity").length;

  return (
    <main className="mx-auto max-w-4xl px-4 py-10">
      <p className="font-semibold text-cyanbrand">Resident guide</p>
      <h1 className="mt-2 text-4xl font-black">Evacuation centers</h1>
      <p className="mt-3 max-w-2xl text-slate-300">Find the nearest open shelter during flood events. Contact numbers and capacity are shown for each center.</p>

      <section className="mt-8 flex flex-wrap gap-4">
        <div className="flex items-center gap-3 rounded-2xl border border-emerald-300/30 bg-emerald-500/10 px-5 py-3">
          <LifeBuoy size={20} className="text-emerald-300" />
          <span className="font-bold text-emerald-100">{open} open</span>
        </div>
        {nearCap > 0 && (
          <div className="flex items-center gap-3 rounded-2xl border border-amber-300/30 bg-amber-500/10 px-5 py-3">
            <span className="font-bold text-amber-100">{nearCap} near capacity</span>
          </div>
        )}
      </section>

      <section className="mt-6">
        <EvacuationList centers={centers} />
      </section>

      {centers.length === 0 && (
        <div className="mt-12 rounded-3xl border border-white/10 bg-panel p-8 text-center">
          <p className="text-lg text-slate-300">No evacuation centers listed yet.</p>
        </div>
      )}
    </main>
  );
}
