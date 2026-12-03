/* eslint-disable react/no-unescaped-entities */
"use client";

export default function OfflinePage() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-slate-950 px-6 text-center text-white">
      <div className="max-w-lg">
        <div className="text-6xl mb-6">??</div>
        <h1 className="text-4xl font-bold mb-4">You're offline</h1>
        <p className="text-slate-400 mb-8">
          Codeverse needs an internet connection to load this page.
          Check your connection and try again.
        </p>
        <button
          onClick={() => window.location.reload()}
          className="rounded-xl bg-emerald-500 px-7 py-3 font-semibold text-slate-950 hover:bg-emerald-400"
        >
          Try again
        </button>
        <p className="mt-8 text-sm text-slate-500">Keep learning. Keep building. Keep growing.</p>
      </div>
    </main>
  );
}
