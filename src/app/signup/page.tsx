import Link from "next/link";
import { Suspense } from "react";
import { signUp } from "../auth-actions";

async function SignupContent({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f5f7f2] px-5 py-12">
      <section className="w-full max-w-md rounded-3xl border border-emerald-100 bg-white p-8 shadow-sm">
        <Link href="/" className="text-2xl font-black tracking-tight text-emerald-700">CODEVERSE</Link>
        <p className="mt-8 text-sm font-semibold text-emerald-700">YOUR CODING JOURNEY STARTS HERE</p>
        <h1 className="mt-2 text-3xl font-bold text-slate-900">Create your account</h1>
        <p className="mt-2 text-sm text-slate-500">Build skills, solve problems and create something amazing.</p>

        {error && <p className="mt-5 rounded-xl bg-red-50 p-3 text-sm text-red-700">{error}</p>}

        <form action={signUp} className="mt-7 space-y-4">
          <label className="block text-sm font-medium text-slate-700">
            Full name
            <input name="name" required autoComplete="name" className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-emerald-500" placeholder="Your name" />
          </label>
          <label className="block text-sm font-medium text-slate-700">
            Email address
            <input name="email" type="email" required autoComplete="email" className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-emerald-500" placeholder="you@example.com" />
          </label>
          <label className="block text-sm font-medium text-slate-700">
            Password
            <input name="password" type="password" required minLength={8} autoComplete="new-password" className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-emerald-500" placeholder="At least 8 characters" />
          </label>
          <button className="w-full rounded-xl bg-emerald-600 px-5 py-3.5 font-semibold text-white transition hover:bg-emerald-700">Create account</button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-500">Already have an account? <Link href="/login" className="font-semibold text-emerald-700">Log in</Link></p>
        <Link href="/" className="mt-6 block text-center text-sm text-slate-400 hover:text-emerald-700">← Back to CODEVERSE</Link>
      </section>
    </main>
  );
}

export default function SignupPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  return (
    <Suspense
      fallback={
        <main className="flex min-h-screen items-center justify-center bg-[#f5f7f2]">
          <p className="text-emerald-700">Loading signup...</p>
        </main>
      }
    >
      <SignupContent searchParams={searchParams} />
    </Suspense>
  );
}