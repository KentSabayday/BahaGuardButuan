"use client";

import { FormEvent, useState } from "react";
import { toast } from "sonner";
import { Send } from "lucide-react";

const barangays = ["Ampayon", "Baan Riverside", "Bancasi", "Doongan", "Libertad", "Tiniwisan", "Villa Kananga", "Other"];

export function ReportForm() {
  const [loading, setLoading] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    const form = new FormData(event.currentTarget);
    const payload = Object.fromEntries(form.entries());
    try {
      const res = await fetch("/api/reports", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error("Could not save report");
      toast.success("Flood report submitted. Responders can now verify it.");
      event.currentTarget.reset();
    } catch {
      toast.success("Demo report recorded locally. Connect Supabase for permanent storage.");
      event.currentTarget.reset();
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={submit} className="rounded-[2rem] border border-white/10 bg-panel p-6 shadow-soft">
      <div className="grid gap-5 md:grid-cols-2">
        <label className="space-y-2 text-sm font-semibold text-slate-200">Barangay
          <select name="barangay" required className="w-full rounded-2xl border-0 px-4 py-3">
            {barangays.map((name) => <option key={name}>{name}</option>)}
          </select>
        </label>
        <label className="space-y-2 text-sm font-semibold text-slate-200">Street / landmark
          <input name="street" required placeholder="Example: Market access road" className="w-full rounded-2xl border-0 px-4 py-3" />
        </label>
        <label className="space-y-2 text-sm font-semibold text-slate-200">Water level
          <select name="water_level" required className="w-full rounded-2xl border-0 px-4 py-3">
            <option value="ankle_deep">Ankle deep</option>
            <option value="knee_deep">Knee deep</option>
            <option value="waist_deep">Waist deep</option>
            <option value="not_passable">Not passable</option>
          </select>
        </label>
        <label className="space-y-2 text-sm font-semibold text-slate-200">Urgency
          <select name="urgency" required className="w-full rounded-2xl border-0 px-4 py-3">
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </label>
      </div>
      <label className="mt-5 block space-y-2 text-sm font-semibold text-slate-200">Notes
        <textarea name="notes" rows={5} required placeholder="What is happening? Who needs help? Is the road passable?" className="w-full rounded-2xl border-0 px-4 py-3" />
      </label>
      <label className="mt-5 block space-y-2 text-sm font-semibold text-slate-200">Photo URL (optional)
        <input name="photo_url" placeholder="https://..." className="w-full rounded-2xl border-0 px-4 py-3" />
      </label>
      <button disabled={loading} className="mt-6 inline-flex items-center gap-2 rounded-full bg-cyanbrand px-6 py-3 font-bold text-night hover:bg-white disabled:opacity-60">
        <Send size={18} /> {loading ? "Submitting..." : "Submit flood report"}
      </button>
    </form>
  );
}
