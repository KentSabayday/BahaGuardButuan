import type { FloodReport } from "@/lib/types";
import { prettyWaterLevel } from "@/lib/utils";
import { StatusPill } from "./status-pill";
import { Clock, MapPinned } from "lucide-react";
import { formatDistanceToNow } from "date-fns";

export function ReportCard({ report }: { report: FloodReport }) {
  return (
    <article className="rounded-3xl border border-white/10 bg-white/[0.04] p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-lg font-bold">{report.barangay}</h3>
          <p className="mt-1 flex items-center gap-2 text-sm text-slate-300"><MapPinned size={16} />{report.street}</p>
        </div>
        <div className="flex gap-2"><StatusPill value={report.urgency} /><StatusPill value={report.status} /></div>
      </div>
      <p className="mt-4 text-sm text-slate-300">Water level: <b className="text-white">{prettyWaterLevel(report.water_level)}</b></p>
      <p className="mt-3 leading-7 text-slate-200">{report.notes}</p>
      <p className="mt-4 flex items-center gap-2 text-xs text-slate-400"><Clock size={14} />{formatDistanceToNow(new Date(report.created_at), { addSuffix: true })}</p>
    </article>
  );
}
