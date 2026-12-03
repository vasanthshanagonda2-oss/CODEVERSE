/* eslint-disable react/no-unescaped-entities */
import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-slate-950 px-6 text-center text-white">
      <div className="max-w-xl">
        <p className="text-emerald-400 font-semibold tracking-widest mb-4">CODEVERSE</p>
        <h1 className="text-8xl font-black text-emerald-400 mb-4">404</h1>
        <h2 className="text-3xl font-bold mb-4">Page not found</h2>
        <p className="text-slate-400 mb-8">
          Looks like this page wandered outside the coding universe.
          Let's get you back on track.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link href="/" className="rounded-xl bg-emerald-500 px-6 py-3 font-semibold text-slate-950 hover:bg-emerald-400">
            Back to Home
          </Link>
          <Link href="/all-tools" className="rounded-xl border border-slate-700 px-6 py-3 hover:bg-slate-800">
            Explore Tools
          </Link>
        </div>
      </div>
    </main>
  );
}
