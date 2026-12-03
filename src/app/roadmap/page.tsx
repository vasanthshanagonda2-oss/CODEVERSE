"use client";

import { useEffect, useState } from "react";

const paths = [
  { name: "Python", level: "Beginner to Advanced", lessons: 24, icon: "🐍", topics: ["Variables and data types", "Conditions and loops", "Functions", "Object-oriented programming", "Projects"] },
  { name: "JavaScript", level: "Beginner to Advanced", lessons: 22, icon: "⚡", topics: ["JavaScript basics", "DOM and events", "Arrays and objects", "Async JavaScript", "Projects"] },
  { name: "Java", level: "Beginner to Advanced", lessons: 20, icon: "☕", topics: ["Java fundamentals", "Control flow", "Classes and objects", "Collections", "Projects"] },
  { name: "C Programming", level: "Beginner to Advanced", lessons: 18, icon: "💻", topics: ["C fundamentals", "Conditions and loops", "Functions", "Pointers", "Projects"] },
  { name: "C++", level: "Beginner to Advanced", lessons: 20, icon: "⚙️", topics: ["C++ basics", "Functions", "OOP", "STL", "Projects"] },
  { name: "SQL", level: "Beginner to Advanced", lessons: 16, icon: "🗄️", topics: ["Database basics", "SELECT queries", "Filtering and sorting", "Joins", "Database projects"] },
  { name: "Web Development", level: "Beginner to Advanced", lessons: 25, icon: "🌐", topics: ["HTML", "CSS", "Responsive design", "JavaScript", "Build a website"] },
  { name: "Machine Learning", level: "Beginner to Advanced", lessons: 18, icon: "🤖", topics: ["Python for ML", "NumPy and data", "Data visualization", "ML models", "Projects"] },
];

export default function RoadmapPage() {
  const [completed, setCompleted] = useState<string[]>(() => { if (typeof window === "undefined") return []; try { return JSON.parse(localStorage.getItem("codeverse_roadmap_progress") || "[]"); } catch { return []; } });
  useEffect(() => { localStorage.setItem("codeverse_roadmap_progress", JSON.stringify(completed)); }, [completed]);
  const [active, setActive] = useState<string | null>(null);
  const total = paths.reduce((sum, path) => sum + path.topics.length, 0);
  const progress = Math.round((completed.length / total) * 100);

  function toggle(key: string) {
    setCompleted(current =>
      current.includes(key) ? current.filter(item => item !== key) : [...current, key]
    );
  }

  return (
    <main className="min-h-screen bg-[#0b1410] px-4 py-8 text-slate-100 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <a href="/playground" className="text-sm text-emerald-400 hover:text-emerald-300">← Back to Playground</a>

        <section className="mt-8 rounded-3xl border border-emerald-900/50 bg-gradient-to-br from-[#173426] to-[#101c16] p-7 sm:p-10">
          <p className="text-sm font-semibold uppercase tracking-widest text-emerald-400">Your learning journey</p>
          <h1 className="mt-3 text-3xl font-bold sm:text-5xl">Become a developer. <span className="text-emerald-400">One step at a time.</span></h1>
          <p className="mt-4 max-w-2xl text-slate-300">Learn programming from absolute beginner level, practise your skills, and build real projects.</p>
          <div className="mt-8">
            <div className="mb-2 flex justify-between text-sm"><span>Overall progress</span><span>{progress}%</span></div>
            <div className="h-3 overflow-hidden rounded-full bg-black/30"><div className="h-full rounded-full bg-emerald-400 transition-all" style={{ width: `${progress}%` }} /></div>
            <p className="mt-2 text-xs text-slate-400">{completed.length} of {total} topics completed</p>
          </div>
        </section>

        <div className="mb-5 mt-10 flex flex-wrap items-end justify-between gap-3">
          <div><h2 className="text-2xl font-bold">Choose your learning path</h2><p className="mt-1 text-sm text-slate-400">Start anywhere. Learn at your own pace.</p></div>
          <span className="rounded-full border border-emerald-800 px-4 py-2 text-xs text-emerald-300">8 learning paths</span>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {paths.map(path => {
            const done = path.topics.filter(topic => completed.includes(`${path.name}:${topic}`)).length;
            const opened = active === path.name;
            return (
              <article key={path.name} className="rounded-2xl border border-white/10 bg-[#121f18] p-5 transition hover:border-emerald-700">
                <div className="flex items-center gap-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-emerald-950 text-3xl">{path.icon}</div>
                  <div className="min-w-0 flex-1"><h3 className="text-xl font-bold">{path.name}</h3><p className="text-xs text-slate-400">{path.level} · {path.lessons} lessons</p></div>
                  <span className="text-sm text-emerald-300">{done}/{path.topics.length}</span>
                </div>
                <div className="mt-5 h-2 overflow-hidden rounded-full bg-black/30"><div className="h-full rounded-full bg-emerald-400" style={{ width: `${done / path.topics.length * 100}%` }} /></div>
                <button onClick={() => setActive(opened ? null : path.name)} className="mt-5 w-full rounded-xl border border-emerald-800/70 px-4 py-3 text-sm font-semibold text-emerald-300 hover:bg-emerald-950/60">{opened ? "Hide curriculum" : "Explore learning path"}</button>
                {opened && <div className="mt-4 space-y-2">{path.topics.map((topic, index) => {
                  const key = `${path.name}:${topic}`;
                  const checked = completed.includes(key);
                  return <button key={key} onClick={() => toggle(key)} className="flex w-full items-center gap-3 rounded-lg bg-[#0b1711] p-3 text-left hover:bg-[#17291e]"><span className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-xs ${checked ? "border-emerald-400 bg-emerald-400 text-black" : "border-slate-600 text-slate-400"}`}>{checked ? "✓" : index + 1}</span><span className={`text-sm ${checked ? "text-emerald-300 line-through" : "text-slate-200"}`}>{topic}</span></button>;
                })}</div>}
              </article>
            );
          })}
        </div>
        <p className="mt-10 text-center text-xs text-slate-500">Keep learning. Keep building. Your developer journey starts here.</p>
      </div>
    </main>
  );
}
