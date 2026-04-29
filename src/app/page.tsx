import Link from "next/link";
import { BellRing, MapPin, ShieldCheck, Waves } from "lucide-react";

const features = [
  { icon: Waves, title: "Report flooding fast", text: "Residents submit water level, barangay, street, and urgency in under one minute." },
  { icon: MapPin, title: "Find safe shelters", text: "Evacuation centers show capacity, status, address, and contact details." },
  { icon: BellRing, title: "Receive alerts", text: "Responders post localized warnings and safety instructions." },
];

export default function Home() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-12 md:py-20">
      <section className="grid gap-10 md:grid-cols-[1.1fr_0.9fr] md:items-center">
        <div>
          <p className="mb-4 inline-flex rounded-full border border-cyanbrand/40 px-4 py-2 text-sm font-semibold text-cyanbrand">Disaster Resiliency MVP</p>
          <h1 className="text-5xl font-black leading-tight md:text-7xl">BahaGuard Butuan</h1>
          <p className="mt-6 max-w-2xl text-xl leading-8 text-slate-300">A community flood reporting, evacuation, and alert coordination platform for Butuan City residents and responders.</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/app" className="rounded-full bg-cyanbrand px-6 py-3 font-bold text-night hover:bg-white">Open demo</Link>
            <Link href="/reports/new" className="rounded-full border border-white/20 px-6 py-3 font-bold text-white hover:bg-white/10">Submit report</Link>
          </div>
        </div>
        <div className="rounded-[2rem] border border-white/10 bg-panel p-6 shadow-soft">
          <div className="rounded-[1.5rem] bg-gradient-to-br from-cyanbrand/30 via-night to-mintbrand/20 p-6">
            <div className="flex items-center justify-between">
              <span className="rounded-full bg-red-500/20 px-3 py-1 text-sm font-semibold text-red-100">High priority</span>
              <ShieldCheck className="text-cyanbrand" />
            </div>
            <h2 className="mt-8 text-3xl font-bold">Libertad: knee-deep flooding</h2>
            <p className="mt-3 text-slate-300">Safer route suggested. Nearest open shelter: Butuan City School Gym.</p>
            <div className="mt-8 grid grid-cols-3 gap-3 text-center">
              <div className="rounded-2xl bg-white/10 p-4"><b className="text-2xl">3</b><p className="text-xs text-slate-300">Active alerts</p></div>
              <div className="rounded-2xl bg-white/10 p-4"><b className="text-2xl">12</b><p className="text-xs text-slate-300">Reports</p></div>
              <div className="rounded-2xl bg-white/10 p-4"><b className="text-2xl">5</b><p className="text-xs text-slate-300">Shelters</p></div>
            </div>
          </div>
        </div>
      </section>
      <section className="mt-16 grid gap-5 md:grid-cols-3">
        {features.map(({ icon: Icon, title, text }) => (
          <div key={title} className="rounded-3xl border border-white/10 bg-white/[0.04] p-6">
            <Icon className="text-cyanbrand" />
            <h3 className="mt-5 text-xl font-bold">{title}</h3>
            <p className="mt-3 text-slate-300">{text}</p>
          </div>
        ))}
      </section>
    </main>
  );
}
