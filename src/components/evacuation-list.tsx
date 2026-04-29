import type { EvacuationCenter } from "@/lib/types";
import { StatusPill } from "./status-pill";
import { Home, Phone } from "lucide-react";

export function EvacuationList({ centers }: { centers: EvacuationCenter[] }) {
  return (
    <div className="space-y-4">
      {centers.map((center) => (
        <div key={center.id} className="rounded-3xl border border-white/10 bg-panel p-5">
          <div className="flex justify-between gap-3">
            <div>
              <h3 className="font-bold">{center.name}</h3>
              <p className="mt-1 text-sm text-slate-300">{center.address}, {center.barangay}</p>
            </div>
            <StatusPill value={center.status} />
          </div>
          <div className="mt-4 flex flex-wrap gap-4 text-sm text-slate-300">
            <span className="flex items-center gap-2"><Home size={16} />Capacity: {center.capacity}</span>
            <span className="flex items-center gap-2"><Phone size={16} />{center.contact}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
