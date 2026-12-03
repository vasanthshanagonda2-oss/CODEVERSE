"use client";

import { useMemo, useState } from "react";

const questions = [
  { topic: "Node.js", q: "What is Node.js?", a: "Node.js is a JavaScript runtime built on the V8 engine. It allows JavaScript to run outside browsers, commonly for servers and command-line tools." },
  { topic: "Node.js", q: "What is the event loop?", a: "The event loop coordinates asynchronous callbacks and non-blocking operations so Node.js can handle many I/O tasks without blocking the main JavaScript thread." },
  { topic: "Node.js", q: "What is middleware in Express?", a: "Middleware is a function that can inspect or modify the request and response, end the request, or pass control to the next middleware." },
  { topic: "Node.js", q: "What is the difference between synchronous and asynchronous code?", a: "Synchronous code executes sequentially and can block further work. Asynchronous code allows other work to continue while waiting for operations such as network or file I/O." },
  { topic: "APIs", q: "What is a REST API?", a: "REST is an architectural style for networked applications. RESTful APIs commonly expose resources through URLs and use HTTP methods to operate on them." },
  { topic: "APIs", q: "What is the difference between PUT and PATCH?", a: "PUT generally replaces a resource representation, while PATCH applies partial modifications. Exact behavior depends on the API contract." },
  { topic: "APIs", q: "What is API pagination?", a: "Pagination divides a large result set into smaller portions. Common approaches include offset-based pagination and cursor-based pagination." },
  { topic: "APIs", q: "What is rate limiting?", a: "Rate limiting restricts how many requests a client can make within a period. It helps protect services from overload and abuse." },
  { topic: "Databases", q: "What is a database index?", a: "An index is a data structure that can speed up queries by helping the database locate rows efficiently. Indexes also consume storage and can slow writes." },
  { topic: "Databases", q: "What is database normalization?", a: "Normalization organizes relational data to reduce duplication and update anomalies by structuring tables and relationships appropriately." },
  { topic: "Databases", q: "What are ACID properties?", a: "Atomicity, Consistency, Isolation and Durability describe key guarantees of reliable database transactions." },
  { topic: "Databases", q: "What is the difference between SQL and NoSQL?", a: "SQL databases typically use relational tables and structured queries. NoSQL databases include document, key-value, wide-column and graph models." },
  { topic: "Security", q: "What is authentication versus authorization?", a: "Authentication verifies who a user is. Authorization determines what that authenticated user is allowed to do." },
  { topic: "Security", q: "Why should passwords be hashed?", a: "Passwords should be stored using a dedicated password-hashing algorithm such as Argon2id, bcrypt or scrypt, with appropriate parameters and salts—not reversible encryption or plain text." },
  { topic: "Security", q: "What is SQL injection?", a: "SQL injection occurs when untrusted input changes the meaning of a database query. Parameterized queries and safe query construction help prevent it." },
  { topic: "Security", q: "What is JWT?", a: "A JSON Web Token is a compact format for representing claims. Its signature can provide integrity, but a typical signed JWT is not encrypted by default." },
  { topic: "System Design", q: "What is caching?", a: "Caching stores frequently accessed data so future requests can be served faster and reduce work on the underlying system." },
  { topic: "System Design", q: "What is a load balancer?", a: "A load balancer distributes incoming traffic across multiple servers to improve availability, capacity and resilience." },
  { topic: "System Design", q: "What is horizontal scaling?", a: "Horizontal scaling adds more machines or instances to handle workload. Vertical scaling increases the resources of an existing machine." },
  { topic: "System Design", q: "What is a message queue?", a: "A message queue allows services to communicate asynchronously by placing messages in a queue for consumers to process." }
];

const KEY = "codeverse-backend-interview-progress";

export default function BackendInterviewPage() {
  const [query, setQuery] = useState("");
  const [topic, setTopic] = useState("All");
  const [revealed, setRevealed] = useState<number[]>([]);
  const [completed, setCompleted] = useState<number[]>(() => {
    if (typeof window === "undefined") return [];
    try { return JSON.parse(localStorage.getItem(KEY) || "[]"); }
    catch { return []; }
  });

  const topics = ["All", ...Array.from(new Set(questions.map(x => x.topic)))];

  const filtered = useMemo(() => questions
    .map((item, index) => ({ ...item, index }))
    .filter(item =>
      (topic === "All" || item.topic === topic) &&
      (item.q + " " + item.a).toLowerCase().includes(query.toLowerCase())
    ), [query, topic]);

  function toggleCompleted(index: number) {
    const next = completed.includes(index)
      ? completed.filter(x => x !== index)
      : [...completed, index];
    setCompleted(next);
    localStorage.setItem(KEY, JSON.stringify(next));
  }

  return (
    <main className="min-h-screen bg-slate-950 px-5 py-12 text-white">
      <div className="mx-auto max-w-4xl">
        <a href="/all-tools" className="text-sm text-emerald-400">← All Tools</a>
        <h1 className="mt-6 text-3xl font-bold">Backend Interview Prep</h1>
        <p className="mt-2 text-slate-400">Prepare for backend developer interviews with practical questions and answers.</p>

        <section className="mt-7 rounded-2xl border border-slate-800 bg-slate-900 p-5">
          <div className="flex justify-between text-sm text-slate-400">
            <span>Your progress</span>
            <span>{completed.length}/{questions.length}</span>
          </div>
          <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-800">
            <div className="h-full rounded-full bg-emerald-500" style={{ width: `${completed.length / questions.length * 100}%` }} />
          </div>
        </section>

        <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search backend questions..." className="mt-6 w-full rounded-xl border border-slate-700 bg-slate-900 p-4" />

        <div className="mt-4 flex flex-wrap gap-2">
          {topics.map(t => (
            <button key={t} onClick={() => setTopic(t)} className={`rounded-full px-4 py-2 text-sm ${topic === t ? "bg-emerald-500 text-slate-950" : "bg-slate-800 text-slate-300"}`}>{t}</button>
          ))}
        </div>

        <div className="mt-7 space-y-4">
          {filtered.map(item => (
            <article key={item.index} className="rounded-2xl border border-slate-800 bg-slate-900 p-5">
              <span className="text-xs text-emerald-400">{item.topic}</span>
              <h2 className="mt-3 font-semibold">{item.q}</h2>
              {revealed.includes(item.index) && <p className="mt-4 text-sm leading-7 text-slate-300">{item.a}</p>}
              <div className="mt-5 flex flex-wrap gap-3">
                <button onClick={() => setRevealed(old => old.includes(item.index) ? old.filter(x => x !== item.index) : [...old, item.index])} className="rounded-lg bg-slate-800 px-4 py-2 text-sm">
                  {revealed.includes(item.index) ? "Hide answer" : "Reveal answer"}
                </button>
                <button onClick={() => toggleCompleted(item.index)} className="rounded-lg border border-emerald-700 px-4 py-2 text-sm text-emerald-400">
                  {completed.includes(item.index) ? "Completed ✓" : "Mark completed"}
                </button>
              </div>
            </article>
          ))}
          {!filtered.length && <p className="py-10 text-center text-slate-400">No matching questions found.</p>}
        </div>
      </div>
    </main>
  );
}
