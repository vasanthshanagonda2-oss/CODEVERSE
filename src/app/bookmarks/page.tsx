/* eslint-disable react-hooks/set-state-in-effect */
"use client";

import { useEffect, useState } from "react";

type Bookmark = { id: string; title: string; url: string; category: string };

export default function BookmarksPage() {
  const [items, setItems] = useState<Bookmark[]>([]);
  const [title, setTitle] = useState("");
  const [url, setUrl] = useState("");
  const [category, setCategory] = useState("Learning");

  useEffect(() => {
    try {
      setItems(JSON.parse(localStorage.getItem("codeverse-bookmarks") || "[]"));
    } catch {
      setItems([]);
    }
  }, []);

  function save(next: Bookmark[]) {
    setItems(next);
    localStorage.setItem("codeverse-bookmarks", JSON.stringify(next));
  }

  function addBookmark(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim() || !url.trim()) return;
    let safeUrl = url.trim();
    if (!/^https?:\/\//i.test(safeUrl)) safeUrl = "https://" + safeUrl;
    try {
      const parsed = new URL(safeUrl);
      if (!["http:", "https:"].includes(parsed.protocol)) return;
      save([{ id: crypto.randomUUID(), title: title.trim(), url: parsed.href, category }, ...items]);
      setTitle("");
      setUrl("");
    } catch {
      alert("Please enter a valid website address.");
    }
  }

  return (
    <main className="min-h-screen bg-slate-950 px-5 py-12 text-white">
      <div className="mx-auto max-w-4xl">
        <a href="/all-tools" className="text-sm text-emerald-400">? All Tools</a>
        <h1 className="mt-6 text-3xl font-bold">My Bookmarks</h1>
        <p className="mt-2 text-slate-400">Keep useful tutorials, documentation and resources in one place.</p>

        <form onSubmit={addBookmark} className="mt-8 grid gap-3 rounded-2xl border border-slate-800 bg-slate-900 p-5 sm:grid-cols-2">
          <input required value={title} onChange={e => setTitle(e.target.value)} placeholder="Bookmark title" className="rounded-xl border border-slate-700 bg-slate-950 p-3" />
          <input required type="text" value={url} onChange={e => setUrl(e.target.value)} placeholder="Website URL" className="rounded-xl border border-slate-700 bg-slate-950 p-3" />
          <select value={category} onChange={e => setCategory(e.target.value)} className="rounded-xl border border-slate-700 bg-slate-950 p-3">
            <option>Learning</option><option>Documentation</option><option>Projects</option><option>Tools</option><option>Other</option>
          </select>
          <button className="rounded-xl bg-emerald-500 p-3 font-semibold text-slate-950">Save Bookmark</button>
        </form>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {items.map(item => (
            <article key={item.id} className="rounded-2xl border border-slate-800 bg-slate-900 p-5">
              <span className="text-xs text-emerald-400">{item.category}</span>
              <h2 className="mt-2 text-lg font-semibold">{item.title}</h2>
              <a href={item.url} target="_blank" rel="noopener noreferrer" className="mt-2 block break-all text-sm text-sky-400">{item.url}</a>
              <button onClick={() => save(items.filter(x => x.id !== item.id))} className="mt-4 text-sm text-rose-400">Delete</button>
            </article>
          ))}
        </div>
        {!items.length && <p className="mt-8 text-center text-slate-500">No bookmarks yet. Save your first resource above.</p>}
      </div>
    </main>
  );
}
