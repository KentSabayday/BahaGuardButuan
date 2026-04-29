import { ReportForm } from "@/components/report-form";

export default function NewReportPage() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-10">
      <p className="font-semibold text-cyanbrand">Resident flow</p>
      <h1 className="mt-2 text-4xl font-black">Submit a flood report</h1>
      <p className="mt-3 max-w-2xl text-slate-300">Use this when you see rising water, blocked roads, or a household that needs help.</p>
      <div className="mt-8"><ReportForm /></div>
    </main>
  );
}
