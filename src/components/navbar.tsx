"use client";

import Link from "next/link";
import { ShieldAlert, Menu, X } from "lucide-react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

const links = [
  { href: "/app", label: "Dashboard" },
  { href: "/reports", label: "Reports" },
  { href: "/reports/new", label: "Report Flood" },
  { href: "/evacuation", label: "Shelters" },
  { href: "/admin", label: "Responder" },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const router = useRouter();

  async function handleSignOut() {
    try {
      await fetch("/api/auth/signout", { method: "POST" });
      toast.success("Signed out.");
    } catch {
      toast.info("Demo mode: signed out locally.");
    }
    router.push("/");
    router.refresh();
  }

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-night/85 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <Link href="/" className="flex items-center gap-3 font-bold tracking-tight">
          <span className="rounded-2xl bg-cyanbrand/15 p-2 text-cyanbrand"><ShieldAlert size={22} /></span>
          <span>BahaGuard Butuan</span>
        </Link>
        {/* Desktop nav */}
        <nav className="hidden items-center gap-5 text-sm text-slate-300 md:flex">
          {links.map((link) => <Link key={link.href} href={link.href} className="transition-colors hover:text-white">{link.label}</Link>)}
          <Link href="/login" className="rounded-full bg-cyanbrand px-4 py-2 font-semibold text-night transition-colors hover:bg-white">Sign in</Link>
          <button onClick={handleSignOut} className="rounded-full border border-white/20 px-4 py-2 text-sm font-semibold text-slate-300 transition-colors hover:bg-white/10 hover:text-white">Sign out</button>
        </nav>
        {/* Mobile toggle */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="text-slate-300 transition-colors hover:text-white md:hidden"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
      {/* Mobile nav */}
      {menuOpen && (
        <nav className="animate-fade-in border-t border-white/10 bg-night/95 px-4 pb-6 pt-4 md:hidden">
          <div className="flex flex-col gap-3">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-2xl px-4 py-3 text-sm font-semibold text-slate-200 transition-colors hover:bg-white/10 hover:text-white"
              >
                {link.label}
              </Link>
            ))}
            <Link href="/login" onClick={() => setMenuOpen(false)} className="rounded-full bg-cyanbrand px-4 py-3 text-center font-semibold text-night transition-colors hover:bg-white">Sign in</Link>
            <button onClick={() => { handleSignOut(); setMenuOpen(false); }} className="rounded-full border border-white/20 px-4 py-3 text-sm font-semibold text-slate-300 transition-colors hover:bg-white/10 hover:text-white">Sign out</button>
          </div>
        </nav>
      )}
    </header>
  );
}
