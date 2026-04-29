"use client";

import { FormEvent, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { toast } from "sonner";
import { CheckCircle, Mail } from "lucide-react";

export function LoginForm() {
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [loading, setLoading] = useState(false);
  const [signupComplete, setSignupComplete] = useState(false);
  const [signupEmail, setSignupEmail] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    const form = new FormData(event.currentTarget);
    const email = String(form.get("email"));
    const password = String(form.get("password"));
    try {
      const supabase = createClient();
      if (mode === "signin") {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) {
          if (error.message.toLowerCase().includes("email not confirmed")) {
            toast.error("Please verify your email first. Check your inbox for the confirmation link.");
          } else {
            toast.error(error.message);
          }
          return;
        }
        toast.success("Signed in successfully.");
        window.location.href = "/app";
      } else {
        const redirectUrl = `${window.location.origin}/auth/callback`;
        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: { emailRedirectTo: redirectUrl },
        });
        if (error) {
          toast.error(error.message);
          return;
        }
        setSignupEmail(email);
        setSignupComplete(true);
        toast.success("Account created! Check your email to verify.");
      }
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  if (signupComplete) {
    return (
      <div className="rounded-[2rem] border border-white/10 bg-panel p-8 shadow-soft text-center">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/20">
          <CheckCircle className="h-8 w-8 text-emerald-400" />
        </div>
        <h2 className="text-2xl font-bold">Check your email</h2>
        <p className="mt-3 text-slate-300">
          We sent a confirmation link to <span className="font-semibold text-white">{signupEmail}</span>.
        </p>
        <div className="mt-4 flex items-center justify-center gap-2 rounded-2xl bg-cyanbrand/10 p-4 text-sm text-cyanbrand">
          <Mail size={18} />
          <span>Click the link in the email to activate your account.</span>
        </div>
        <button
          onClick={() => { setSignupComplete(false); setMode("signin"); }}
          className="mt-6 w-full rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-slate-300 transition-colors hover:bg-white/10 hover:text-white"
        >
          Back to sign in
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-[2rem] border border-white/10 bg-panel p-6 shadow-soft">
      <label className="block space-y-2 text-sm font-semibold text-slate-200">Email
        <input name="email" type="email" required className="w-full rounded-2xl px-4 py-3" placeholder="student@example.com" />
      </label>
      <label className="mt-5 block space-y-2 text-sm font-semibold text-slate-200">Password
        <input name="password" type="password" minLength={6} required className="w-full rounded-2xl px-4 py-3" placeholder="Minimum 6 characters" />
      </label>
      <button disabled={loading} className="mt-6 w-full rounded-full bg-cyanbrand px-6 py-3 font-bold text-night hover:bg-white disabled:opacity-60">
        {loading ? "Please wait..." : mode === "signin" ? "Sign in" : "Create account"}
      </button>
      <button type="button" onClick={() => setMode(mode === "signin" ? "signup" : "signin")} className="mt-4 w-full text-sm text-cyanbrand hover:text-white">
        {mode === "signin" ? "Need an account? Sign up" : "Already have an account? Sign in"}
      </button>
    </form>
  );
}
