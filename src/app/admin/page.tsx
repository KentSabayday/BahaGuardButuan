import { AdminPanel } from "@/components/admin-panel";

export default function AdminPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <p className="font-semibold text-cyanbrand">Responder/admin MVP</p>
      <h1 className="mt-2 text-4xl font-black">Coordinate alerts</h1>
      <p className="mt-3 max-w-2xl text-slate-300">This page is for responders or instructors testing the business logic flow.</p>
      <div className="mt-8"><AdminPanel /></div>
    </main>
  );
}
