import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function prettyWaterLevel(level: string) {
  return level.replace("_", " ").replace(/\b\w/g, (char) => char.toUpperCase());
}

export function severityClass(severity: "low" | "medium" | "high") {
  if (severity === "high") return "border-red-400/50 bg-red-500/12 text-red-100";
  if (severity === "medium") return "border-amber-300/50 bg-amber-500/12 text-amber-100";
  return "border-emerald-300/50 bg-emerald-500/12 text-emerald-100";
}
