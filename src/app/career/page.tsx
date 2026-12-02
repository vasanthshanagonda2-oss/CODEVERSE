"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const milestones = [
  { id: 1, title: "Learn programming fundamentals", detail: "Understand variables, data types, conditions and loops.", category: "Foundations" },
  { id: 2, title: "Master one programming language", detail: "Build confidence with Python, JavaScript, Java or C++.", category: "Foundations" },
  { id: 3, title: "Learn Data Structures and Algorithms", detail: "Practise arrays, strings, stacks, queues, trees and sorting.", category: "Technical skills" },
  { id: 4, title: "Build real-world projects", detail: "Create practical applications and solve real problems.", category: "Technical skills" },
  { id: 5, title: "Learn databases and Git", detail: "Understand SQL, database design, Git and GitHub.", category: "Technical skills" },
  { id: 6, title: "Practise technical interviews", detail: "Solve coding questions and explain your approach clearly.", category: "Interview preparation" },
  { id: 7, title: "Prepare your resume and portfolio", detail: "Showcase your skills, projects and achievements.", category: "Career preparation" },
  { id: 8, title: "Start applying for opportunities", detail: "Apply for internships, entry-level roles and suitable jobs.", category: "Career preparation" },
];

const roles = [
  {
    icon: "💻",
    title: "Frontend Developer",
    description: "Build beautiful, responsive websites and user interfaces.",
    skills: "HTML · CSS · JavaScript · React",
  },
  {
    icon: "⚙️",
    title: "Backend Developer",
    description: "Build server-side applications, APIs and databases.",
    skills: "Python · Node.js · SQL · APIs",
  },
  {
    icon: "🚀",
    title: "Full-Stack Developer",
    description: "Develop complete applications from frontend to backend.",
    skills: "React · Next.js · Databases · APIs",
  },
  {
    icon: "📊",
    title: "Data Analyst",
    description: "Explore data and turn information into useful insights.",
    skills: "Python · SQL · Excel · Visualization",
  },
];

export default function CareerPage() {
  const [completed, setCompleted] = useState<number[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        const saved = localStorage.getItem("codeverse-career-milestones");
        if (saved) {
          const parsed: unknown = JSON.parse(saved);
          if (Array.isArray(parsed)) {
            setCompleted(parsed.filter(
              (id): id is number => Number.isInteger(id)
            ));
          }
        }
      } catch {
        setCompleted([]);
      }
      setReady(true);
    }, 0);

    return () => window.clearTimeout(timer);
  }, []);

  function toggleMilestone(id: number) {
    const updated = completed.includes(id)
      ? completed.filter((item) => item !== id)
      : [...completed, id];

    setCompleted(updated);
    localStorage.setItem(
      "codeverse-career-milestones",
      JSON.stringify(updated)
    );
  }

  const percentage = Math.round((completed.length / milestones.length) * 100);

  return (
    <main className="min-h-screen bg-[#f7f8f3] px-5 py-8 text-slate-800 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-6xl">
        <Link href="/" className="text-sm font-semibold text-emerald-700 hover:text-emerald-900">
          ← Back to dashboard
        </Link>

        <section className="mt-8 overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-emerald-950 to-emerald-800 p-8 text-white sm:p-12">
          <p className="text-sm font-semibold tracking-widest text-emerald-300">
            CODEVERSE · CAREER CENTRE
          </p>
          <h1 className="mt-5 max-w-3xl text-3xl font-bold leading-tight sm:text-5xl">
            Turn your programming skills into a career. 🚀
          </h1>
          <p className="mt-5 max-w-2xl leading-7 text-emerald-50">
            Discover career paths, develop practical skills, prepare for interviews
            and take meaningful steps towards becoming a professional developer.
          </p>
          <Link
            href="#roadmap"
            className="mt-8 inline-block rounded-xl bg-white px-6 py-3 font-semibold text-emerald-900 hover:bg-emerald-50"
          >
            Explore your roadmap →
          </Link>
        </section>

        <section className="mt-10">
          <div>
            <p className="text-sm font-bold tracking-wider text-emerald-700">EXPLORE OPPORTUNITIES</p>
            <h2 className="mt-2 text-2xl font-bold">Choose a career direction</h2>
            <p className="mt-2 text-sm text-slate-500">
              Explore different roles and the skills commonly used in each.
            </p>
          </div>

          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            {roles.map((role) => (
              <article key={role.title} className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm">
                <span className="text-4xl">{role.icon}</span>
                <h3 className="mt-4 text-xl font-bold">{role.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-500">{role.description}</p>
                <div className="mt-5 rounded-xl bg-emerald-50 p-3 text-sm font-medium text-emerald-800">
                  {role.skills}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="roadmap" className="mt-12">
          <p className="text-sm font-bold tracking-wider text-emerald-700">YOUR CAREER JOURNEY</p>
          <h2 className="mt-2 text-2xl font-bold">Developer roadmap</h2>
          <p className="mt-2 text-sm text-slate-500">
            Follow these milestones at your own pace. Tick each one when you complete it.
          </p>

          <div className="mt-6 rounded-3xl border border-emerald-100 bg-white p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="font-bold">Your career preparation</p>
                <p className="mt-1 text-sm text-slate-500">
                  {ready ? `${completed.length} of ${milestones.length} milestones completed` : "Loading your progress..."}
                </p>
              </div>
              <span className="text-2xl font-bold text-emerald-700">
                {ready ? `${percentage}%` : "—"}
              </span>
            </div>
            <div className="mt-5 h-3 overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full rounded-full bg-emerald-600 transition-all duration-500"
                style={{ width: `${percentage}%` }}
              />
            </div>
          </div>

          <div className="mt-6 space-y-4">
            {milestones.map((item, index) => {
              const done = completed.includes(item.id);

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => toggleMilestone(item.id)}
                  className={`flex w-full items-start gap-4 rounded-2xl border p-5 text-left transition hover:shadow-sm ${
                    done ? "border-emerald-200 bg-emerald-50" : "border-slate-100 bg-white"
                  }`}
                >
                  <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-bold ${
                    done ? "bg-emerald-700 text-white" : "bg-slate-100 text-slate-600"
                  }`}>
                    {done ? "✓" : index + 1}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-xs font-bold uppercase tracking-wide text-emerald-700">
                      {item.category}
                    </span>
                    <span className={`mt-1 block font-bold ${done ? "text-emerald-900" : "text-slate-800"}`}>
                      {item.title}
                    </span>
                    <span className="mt-1 block text-sm leading-6 text-slate-500">
                      {item.detail}
                    </span>
                  </span>
                  <span className="shrink-0 text-xs font-semibold text-slate-400">
                    {done ? "Completed" : "Mark done"}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        <section className="mt-12">
          <p className="text-sm font-bold tracking-wider text-emerald-700">KEEP DEVELOPING</p>
          <h2 className="mt-2 text-2xl font-bold">Your next steps</h2>

          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            <Link href="/learn" className="rounded-2xl border border-slate-100 bg-white p-6 hover:border-emerald-300">
              <span className="text-3xl">📚</span>
              <h3 className="mt-3 font-bold">Learn programming</h3>
              <p className="mt-2 text-sm text-slate-500">Strengthen your foundations.</p>
            </Link>
            <Link href="/challenges" className="rounded-2xl border border-slate-100 bg-white p-6 hover:border-emerald-300">
              <span className="text-3xl">🧠</span>
              <h3 className="mt-3 font-bold">Practise coding</h3>
              <p className="mt-2 text-sm text-slate-500">Improve your problem-solving skills.</p>
            </Link>
            <Link href="/projects" className="rounded-2xl border border-slate-100 bg-white p-6 hover:border-emerald-300">
              <span className="text-3xl">🛠️</span>
              <h3 className="mt-3 font-bold">Build projects</h3>
              <p className="mt-2 text-sm text-slate-500">Create work for your portfolio.</p>
            </Link>
          </div>
        </section>

        <footer className="mt-12 pb-6 text-center text-sm text-slate-400">
          CODEVERSE · Learn. Build. Grow.
        </footer>
      </div>
    </main>
  );
}

