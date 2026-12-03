"use client";

import { useState } from "react";

function decodePart(part: string) {
  const normalized = part.replace(/-/g, "+").replace(/_/g, "/");
  const binary = atob(normalized.padEnd(Math.ceil(normalized.length / 4) * 4, "="));
  const bytes = Uint8Array.from(binary, c => c.charCodeAt(0));
  return new TextDecoder().decode(bytes);
}

export default function JwtDecoderPage() {
  const [token, setToken] = useState("");
  const [result, setResult] = useState<{header: unknown; payload: unknown} | null>(null);
  const [error, setError] = useState("");

  function decode() {
    setError("");
    setResult(null);
    try {
      const parts = token.trim().split(".");
      if (parts.length !== 3) throw new Error("A JWT must contain three dot-separated parts.");
      const header = JSON.parse(decodePart(parts[0]));
      const payload = JSON.parse(decodePart(parts[1]));
      setResult({ header, payload });
    } catch (e) {
      setError(e instanceof Error ? e.message : "Invalid JWT token.");
    }
  }

  async function copy(value: unknown) {
    await navigator.clipboard.writeText(JSON.stringify(value, null, 2));
  }

  return (
    <main className="min-h-screen bg-slate-950 px-5 py-12 text-white">
      <div className="mx-auto max-w-4xl">
        <a href="/all-tools" className="text-sm text-emerald-400">← All Tools</a>
        <h1 className="mt-6 text-3xl font-bold">JWT Decoder</h1>
        <p className="mt-2 text-slate-400">Inspect JSON Web Token headers and payloads in your browser.</p>
        <textarea value={token} onChange={e => setToken(e.target.value)} placeholder="Paste your JWT here..." rows={6} className="mt-8 w-full rounded-2xl border border-slate-700 bg-slate-900 p-4 font-mono text-sm outline-none focus:border-emerald-500" />
        <button onClick={decode} className="mt-4 rounded-xl bg-emerald-500 px-6 py-3 font-semibold text-slate-950">Decode Token</button>
        {error && <p role="alert" className="mt-5 rounded-xl bg-rose-950 p-4 text-rose-300">{error}</p>}
        {result && (
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {(["header", "payload"] as const).map(key => (
              <section key={key} className="min-w-0 rounded-2xl border border-slate-800 bg-slate-900 p-5">
                <div className="flex items-center justify-between gap-3">
                  <h2 className="text-lg font-semibold capitalize">{key}</h2>
                  <button onClick={() => copy(result[key])} className="text-sm text-emerald-400">Copy JSON</button>
                </div>
                <pre className="mt-4 overflow-x-auto whitespace-pre-wrap break-all text-sm text-slate-300">{JSON.stringify(result[key], null, 2)}</pre>
              </section>
            ))}
          </div>
        )}
        <p className="mt-8 rounded-xl border border-amber-800 bg-amber-950/40 p-4 text-sm text-amber-300">
          Security notice: This tool only decodes token contents. It does not verify signatures, validate claims, or establish that a token is trustworthy. Avoid pasting real production tokens or secrets.
        </p>
      </div>
    </main>
  );
}
