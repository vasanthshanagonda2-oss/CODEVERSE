/* eslint-disable react-hooks/set-state-in-effect */
"use client";

import { useEffect, useState } from "react";

const KEY = "codeverse-study-streak";
const today = () => new Date().toLocaleDateString("en-CA");

export default function StudyStreakPage() {
  const [days, setDays] = useState<string[]>([]);
  const [goal, setGoal] = useState(30);
  const [minutes, setMinutes] = useState(30);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(KEY) || "{}");
      setDays(Array.isArray(saved.days) ? saved.days : []);
      setGoal(Number(saved.goal) || 30);
    } catch {}
  }, []);

  function save(nextDays: string[], nextGoal = goal) {
    setDays(nextDays);
    setGoal(nextGoal);
    localStorage.setItem(KEY, JSON.stringify({ days: nextDays, goal: nextGoal }));
  }

  const currentStreak = (() => {
    let count = 0;
    const date = new Date();
    if (!days.includes(today())) date.setDate(date.getDate() - 1);
    while (days.includes(date.toLocaleDateString("en-CA"))) {
      count++;
      date.setDate(date.getDate() - 1);
    }
    return count;
  })();

  const last7 = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - i));
    return d.toLocaleDateString("en-CA");
  });

  return (
    <main className="min-h-screen bg-slate-950 px-5 py-12 text-white">
      <div className="mx-auto max-w-4xl">
        <a href="/dashboard" className="text-sm text-emerald-400">? Dashboard</a>
        <h1 className="mt-6 text-3xl font-bold">Study Streak</h1>
        <p className="mt-2 text-slate-400">Build a consistent coding habit, one day at a time.</p>

        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-5">
            <p className="text-sm text-slate-400">Current streak</p>
            <p className="mt-2 text-4xl font-bold text-emerald-400">{currentStreak} ??</p>
            <p className="text-xs text-slate-500">consecutive days</p>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-5">
            <p className="text-sm text-slate-400">Total study days</p>
            <p className="mt-2 text-4xl font-bold">{days.length}</p>
            <p className="text-xs text-slate-500">days completed</p>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-5">
            <p className="text-sm text-slate-400">Daily goal</p>
            <p className="mt-2 text-4xl font-bold">{goal} min</p>
            <p className="text-xs text-slate-500">your target</p>
          </div>
        </div>

        <section className="mt-6 rounded-2xl border border-slate-800 bg-slate-900 p-6">
          <h2 className="text-xl font-semibold">Today&apos;s study session</h2>
          <label className="mt-4 block text-sm text-slate-400">Daily goal (minutes)</label>
          <input type="number" min="5" max="600" value={goal} onChange={e => save(days, Math.max(5, Number(e.target.value) || 5))} className="mt-2 w-full rounded-xl border border-slate-700 bg-slate-950 p-3 sm:max-w-xs" />
          <label className="mt-4 block text-sm text-slate-400">Minutes studied today</label>
          <input type="number" min="0" max="1440" value={minutes} onChange={e => setMinutes(Math.max(0, Math.min(1440, Number(e.target.value) || 0)))} className="mt-2 w-full rounded-xl border border-slate-700 bg-slate-950 p-3 sm:max-w-xs" />
          <button disabled={minutes < goal || days.includes(today())} onClick={() => save([...days, today()])} className="mt-5 rounded-xl bg-emerald-500 px-5 py-3 font-semibold text-slate-950 disabled:cursor-not-allowed disabled:opacity-40">
            {days.includes(today()) ? "Today's goal completed ?" : minutes >= goal ? "Complete today's goal" : `Study ${goal - minutes} more minutes`}
          </button>
        </section>

        <section className="mt-6 rounded-2xl border border-slate-800 bg-slate-900 p-6">
          <h2 className="text-xl font-semibold">Last 7 days</h2>
          <div className="mt-5 grid grid-cols-7 gap-2">
            {last7.map((day) => (
              <div key={day} className="text-center">
                <div className={`mx-auto flex h-10 w-10 items-center justify-center rounded-xl ${days.includes(day) ? "bg-emerald-500 text-slate-950" : "bg-slate-800 text-slate-500"}`}>
                  {days.includes(day) ? "?" : "·"}
                </div>
                <p className="mt-2 text-xs text-slate-400">{["S","M","T","W","T","F","S"][new Date(day + "T12:00:00").getDay()]}</p>
              </div>
            ))}
          </div>
        </section>
        <p className="mt-5 text-xs text-slate-500">Study history is saved in this browser. It is not synced across devices.</p>
      </div>
    </main>
  );
}
