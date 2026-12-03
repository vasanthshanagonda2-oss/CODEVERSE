/* eslint-disable react/no-unescaped-entities */
"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Codeverse application error:", error);
  }, [error]);

  return (
    <main className="min-h-[75vh] flex items-center justify-center px-6 py-16">
      <div className="max-w-lg text-center">
        <div className="text-6xl mb-6">???</div>
        <h1 className="text-3xl font-bold">Something went wrong</h1>
        <p className="mt-3 text-slate-400">
          Your learning journey doesn't have to stop here. Try again or return
          to your Codeverse home page.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <button
            onClick={() => reset()}
            className="rounded-xl bg-emerald-500 px-6 py-3 font-semibold text-slate-950"
          >
            Try again
          </button>
          <Link
            href="/"
            className="rounded-xl border border-slate-600 px-6 py-3"
          >
            Go home
          </Link>
        </div>
      </div>
    </main>
  );
}
