import { LoginForm } from "@/components/login-form";

export default function LoginPage() {
  return (
    <main className="mx-auto grid max-w-5xl gap-8 px-4 py-10 md:grid-cols-[0.9fr_1.1fr] md:items-center">
      <div>
        <p className="font-semibold text-cyanbrand">Secure access</p>
        <h1 className="mt-2 text-4xl font-black">Sign in to BahaGuard</h1>
        <p className="mt-3 text-slate-300">Residents can report floods. Responders can verify reports and post alerts.</p>
      </div>
      <LoginForm />
    </main>
  );
}
