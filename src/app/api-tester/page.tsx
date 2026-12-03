"use client";

import { useState } from "react";

export default function ApiTesterPage() {
  const [url, setUrl] = useState("https://jsonplaceholder.typicode.com/posts/1");
  const [method, setMethod] = useState("GET");
  const [headers, setHeaders] = useState('{\n  "Accept": "application/json"\n}');
  const [body, setBody] = useState('{\n  "title": "Codeverse test",\n  "body": "Hello API",\n  "userId": 1\n}');
  const [response, setResponse] = useState("");
  const [status, setStatus] = useState("");
  const [duration, setDuration] = useState("");
  const [loading, setLoading] = useState(false);

  async function sendRequest() {
    setLoading(true);
    setResponse("");
    setStatus("");
    setDuration("");
    const start = performance.now();

    try {
      const parsedHeaders = JSON.parse(headers);
      if (!url.trim()) throw new Error("Enter a request URL.");
      const options: RequestInit = { method, headers: parsedHeaders };

      if (["POST", "PUT", "PATCH"].includes(method)) {
        options.body = body;
        if (!Object.keys(parsedHeaders).some(k => k.toLowerCase() === "content-type")) {
          parsedHeaders["Content-Type"] = "application/json";
        }
      }

      const result = await fetch(url, options);
      const text = await result.text();
      setStatus(`${result.status} ${result.statusText}`);
      try {
        setResponse(JSON.stringify(JSON.parse(text), null, 2));
      } catch {
        setResponse(text);
      }
      setDuration(`${Math.round(performance.now() - start)} ms`);
    } catch (error) {
      setStatus("Request failed");
      setResponse(error instanceof Error ? error.message : "Unknown error");
      setDuration(`${Math.round(performance.now() - start)} ms`);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-slate-950 px-5 py-12 text-white">
      <div className="mx-auto max-w-5xl">
        <a href="/all-tools" className="text-sm text-emerald-400">← All Tools</a>
        <h1 className="mt-6 text-3xl font-bold">API Tester</h1>
        <p className="mt-2 text-slate-400">Send HTTP requests and inspect API responses from your browser.</p>

        <section className="mt-8 space-y-4 rounded-2xl border border-slate-800 bg-slate-900 p-5">
          <div className="flex flex-col gap-3 sm:flex-row">
            <select value={method} onChange={e => setMethod(e.target.value)} className="rounded-xl border border-slate-700 bg-slate-950 p-3">
              {["GET", "POST", "PUT", "PATCH", "DELETE"].map(m => <option key={m}>{m}</option>)}
            </select>
            <input value={url} onChange={e => setUrl(e.target.value)} placeholder="https://api.example.com/resource" className="min-w-0 flex-1 rounded-xl border border-slate-700 bg-slate-950 p-3" />
            <button onClick={sendRequest} disabled={loading} className="rounded-xl bg-emerald-500 px-6 py-3 font-semibold text-slate-950 disabled:opacity-50">
              {loading ? "Sending..." : "Send"}
            </button>
          </div>

          <label className="block text-sm font-semibold">Headers (JSON)</label>
          <textarea value={headers} onChange={e => setHeaders(e.target.value)} rows={4} className="w-full rounded-xl border border-slate-700 bg-slate-950 p-3 font-mono text-sm" />

          {["POST", "PUT", "PATCH"].includes(method) && <>
            <label className="block text-sm font-semibold">Request body</label>
            <textarea value={body} onChange={e => setBody(e.target.value)} rows={7} className="w-full rounded-xl border border-slate-700 bg-slate-950 p-3 font-mono text-sm" />
          </>}
        </section>

        <section className="mt-6 rounded-2xl border border-slate-800 bg-slate-900 p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-xl font-semibold">Response</h2>
            <div className="flex gap-4 text-sm text-slate-400">
              {status && <span>{status}</span>}
              {duration && <span>{duration}</span>}
            </div>
          </div>
          <pre className="mt-4 min-h-40 overflow-x-auto whitespace-pre-wrap break-all rounded-xl bg-slate-950 p-4 text-sm text-emerald-300">{response || "Your API response will appear here."}</pre>
        </section>

        <p className="mt-5 text-xs text-amber-400">Browser CORS restrictions may block some APIs. Avoid sending passwords, private keys, or production secrets. Requests are sent directly from your browser to the target API.</p>
      </div>
    </main>
  );
}
