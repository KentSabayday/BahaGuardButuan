import { cn } from "@/lib/utils";

export function StatusPill({ value }: { value: string }) {
  const className = value === "high" || value === "new"
    ? "bg-red-500/15 text-red-100 border-red-400/40"
    : value === "medium" || value === "verified" || value === "near_capacity"
    ? "bg-amber-500/15 text-amber-100 border-amber-300/40"
    : "bg-emerald-500/15 text-emerald-100 border-emerald-300/40";

  return <span className={cn("rounded-full border px-3 py-1 text-xs font-bold uppercase tracking-wide", className)}>{value.replace("_", " ")}</span>;
}
