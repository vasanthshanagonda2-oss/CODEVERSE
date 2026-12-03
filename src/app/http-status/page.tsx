"use client";

import { useState } from "react";

const codes = [
  [100,"Continue","Informational","The server received the request headers."],
  [101,"Switching Protocols","Informational","The server is changing protocols."],
  [200,"OK","Success","The request succeeded."],
  [201,"Created","Success","A new resource was created."],
  [202,"Accepted","Success","The request was accepted for processing."],
  [204,"No Content","Success","The request succeeded with no response body."],
  [301,"Moved Permanently","Redirect","The resource has a new permanent URL."],
  [302,"Found","Redirect","The resource is temporarily available at another URL."],
  [304,"Not Modified","Redirect","The cached resource can be reused."],
  [307,"Temporary Redirect","Redirect","Repeat the request at another URL without changing its method."],
  [308,"Permanent Redirect","Redirect","The resource has permanently moved."],
  [400,"Bad Request","Client Error","The request contains invalid data."],
  [401,"Unauthorized","Client Error","Authentication is required or invalid."],
  [403,"Forbidden","Client Error","The server refuses to authorize the request."],
  [404,"Not Found","Client Error","The requested resource does not exist."],
  [405,"Method Not Allowed","Client Error","The HTTP method is not supported for this resource."],
  [408,"Request Timeout","Client Error","The server timed out waiting for the request."],
  [409,"Conflict","Client Error","The request conflicts with the current resource state."],
  [410,"Gone","Client Error","The resource is no longer available."],
  [413,"Content Too Large","Client Error","The request body exceeds the server limit."],
  [415,"Unsupported Media Type","Client Error","The request format is not supported."],
  [422,"Unprocessable Content","Client Error","The request format is valid but its instructions cannot be processed."],
  [429,"Too Many Requests","Client Error","The client has sent too many requests."],
  [500,"Internal Server Error","Server Error","The server encountered an unexpected condition."],
  [501,"Not Implemented","Server Error","The server does not support the requested functionality."],
  [502,"Bad Gateway","Server Error","The server received an invalid upstream response."],
  [503,"Service Unavailable","Server Error","The server is temporarily unavailable."],
  [504,"Gateway Timeout","Server Error","An upstream server did not respond in time."]
] as const;

export default function HttpStatusPage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");

  const filtered = codes.filter(([code, name, group, description]) =>
    (category === "All" || group === category) &&
    `${code} ${name} ${description}`.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <main className="min-h-screen bg-slate-950 px-5 py-12 text-white">
      <div className="mx-auto max-w-5xl">
        <a href="/all-tools" className="text-sm text-emerald-400">← All Tools</a>
        <h1 className="mt-6 text-3xl font-bold">HTTP Status Codes</h1>
        <p className="mt-2 text-slate-400">Search common HTTP response codes and understand what they mean.</p>

        <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search by code, name or meaning..." className="mt-8 w-full rounded-xl border border-slate-700 bg-slate-900 p-4" />

        <div className="mt-4 flex flex-wrap gap-2">
          {["All","Informational","Success","Redirect","Client Error","Server Error"].map(item => (
            <button key={item} onClick={() => setCategory(item)} className={`rounded-full px-4 py-2 text-sm ${category === item ? "bg-emerald-500 text-slate-950" : "bg-slate-800 text-slate-300"}`}>{item}</button>
          ))}
        </div>

        <div className="mt-7 grid gap-3 sm:grid-cols-2">
          {filtered.map(([code,name,group,description]) => (
            <article key={code} className="rounded-xl border border-slate-800 bg-slate-900 p-5">
              <div className="flex items-center justify-between gap-3">
                <span className="text-2xl font-bold text-emerald-400">{code}</span>
                <span className="rounded-full bg-slate-800 px-3 py-1 text-xs text-slate-400">{group}</span>
              </div>
              <h2 className="mt-3 font-semibold">{name}</h2>
              <p className="mt-2 text-sm text-slate-400">{description}</p>
            </article>
          ))}
        </div>
        {filtered.length === 0 && <p className="mt-8 text-center text-slate-400">No matching status codes found.</p>}
      </div>
    </main>
  );
}
