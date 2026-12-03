"use client";

import { useEffect, useState } from "react";

const questions = [
  { category: "Introduction", question: "Tell me about yourself.", tip: "Introduce your background, skills, projects and career goal." },
  { category: "Technical", question: "Explain the difference between let, const and var in JavaScript.", tip: "Discuss scope, reassignment and hoisting." },
  { category: "Technical", question: "What is the difference between frontend and backend development?", tip: "Explain the responsibilities of each and how they communicate." },
  { category: "Problem Solving", question: "How would you debug a feature that suddenly stopped working?", tip: "Describe how you reproduce, inspect, isolate and test the issue." },
  { category: "Projects", question: "Tell me about a project you built and the challenges you faced.", tip: "Explain the problem, technology, your contribution and outcome." },
  { category: "Behavioral", question: "Tell me about a time you made a mistake. What did you learn?", tip: "Use a real example and explain what you changed afterward." },
  { category: "Technical", question: "What is an API and how does a REST API work?", tip: "Mention requests, responses, HTTP methods and status codes." },
  { category: "Behavioral", question: "How do you handle tight deadlines?", tip: "Discuss prioritization, communication and breaking work into steps." },
  { category: "Career", question: "Why should we hire you?", tip: "Connect your strengths and evidence to the role's requirements." },
  { category: "Career", question: "Where do you see yourself in three years?", tip: "Show realistic growth goals and willingness to learn." }
];

export default function MockInterviewPage() {
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<string[]>(Array(questions.length).fill(""));
  const [ratings, setRatings] = useState<number[]>(Array(questions.length).fill(0));
  const [showTip, setShowTip] = useState(false);
  const [seconds, setSeconds] = useState(120);
  const [running, setRunning] = useState(false);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    if (!running || seconds <= 0) return;
    const timer = window.setInterval(() => setSeconds(s => s - 1), 1000);
    return () => window.clearInterval(timer);
  }, [running, seconds]);

  const current = questions[index];
  const completed = answers.filter(a => a.trim()).length;
  const average = ratings.filter(Boolean).length
    ? (ratings.reduce((a, b) => a + b, 0) / ratings.filter(Boolean).length).toFixed(1)
    : "—";

  function moveTo(next: number) {
    setIndex(next);
    setSeconds(120);
    setRunning(false);
    setShowTip(false);
  }

  function restart() {
    setIndex(0);
    setAnswers(Array(questions.length).fill(""));
    setRatings(Array(questions.length).fill(0));
    setSeconds(120);
    setRunning(false);
    setFinished(false);
    setShowTip(false);
  }

  return (
    <main className="min-h-screen bg-slate-950 px-5 py-10 text-white">
      <div className="mx-auto max-w-4xl">
        <a href="/all-tools" className="text-sm text-emerald-400">← All Tools</a>
        <h1 className="mt-6 text-3xl font-bold">Mock Interview Practice</h1>
        <p className="mt-2 text-slate-400">Practise common interview questions and review your answers.</p>

        <div className="mt-7 grid grid-cols-3 gap-3">
          <div className="rounded-xl border border-slate-800 bg-slate-900 p-4"><p className="text-xs text-slate-400">Questions answered</p><p className="mt-1 text-2xl font-bold">{completed}/{questions.length}</p></div>
          <div className="rounded-xl border border-slate-800 bg-slate-900 p-4"><p className="text-xs text-slate-400">Self-rating average</p><p className="mt-1 text-2xl font-bold">{average}</p></div>
          <div className="rounded-xl border border-slate-800 bg-slate-900 p-4"><p className="text-xs text-slate-400">Current question</p><p className="mt-1 text-2xl font-bold">{index + 1}/{questions.length}</p></div>
        </div>

        {finished ? (
          <section className="mt-7 rounded-2xl border border-emerald-800 bg-slate-900 p-7 text-center">
            <h2 className="text-2xl font-bold">Practice completed!</h2>
            <p className="mt-3 text-slate-300">You answered {completed} out of {questions.length} questions.</p>
            <p className="mt-2 text-slate-400">Your average self-rating: {average}/5</p>
            <button onClick={restart} className="mt-6 rounded-xl bg-emerald-500 px-6 py-3 font-semibold text-slate-950">Start again</button>
          </section>
        ) : (
          <section className="mt-7 rounded-2xl border border-slate-800 bg-slate-900 p-5 sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-sm text-emerald-300">{current.category}</span>
              <span className="font-mono text-lg">{Math.floor(seconds / 60)}:{String(seconds % 60).padStart(2, "0")}</span>
            </div>

            <div className="mt-5 h-2 overflow-hidden rounded-full bg-slate-800">
              <div className="h-full rounded-full bg-emerald-500" style={{ width: `${((index + 1) / questions.length) * 100}%` }} />
            </div>

            <h2 className="mt-7 text-2xl font-semibold">{current.question}</h2>

            <button onClick={() => setShowTip(v => !v)} className="mt-4 text-sm text-emerald-400">
              {showTip ? "Hide hint" : "Show hint"}
            </button>
            {showTip && <p className="mt-2 rounded-xl bg-slate-800 p-3 text-sm text-slate-300">{current.tip}</p>}

            <textarea
              value={answers[index]}
              onChange={e => setAnswers(old => old.map((a, i) => i === index ? e.target.value : a))}
              placeholder="Write your interview answer here..."
              rows={7}
              className="mt-5 w-full rounded-xl border border-slate-700 bg-slate-950 p-4 text-white outline-none focus:border-emerald-400"
            />

            <div className="mt-5">
              <p className="text-sm text-slate-400">Rate your answer (1 = needs work, 5 = excellent)</p>
              <div className="mt-2 flex gap-2">
                {[1, 2, 3, 4, 5].map(n => (
                  <button key={n} onClick={() => setRatings(old => old.map((r, i) => i === index ? n : r))}
                    className={`h-10 w-10 rounded-lg ${ratings[index] === n ? "bg-emerald-500 text-slate-950" : "bg-slate-800 text-white"}`}>{n}</button>
                ))}
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-3">
              <button onClick={() => setRunning(v => !v)} className="rounded-xl border border-slate-600 px-4 py-2">{running ? "Pause timer" : "Start timer"}</button>
              <div className="flex gap-2">
                <button disabled={index === 0} onClick={() => moveTo(index - 1)} className="rounded-xl bg-slate-800 px-4 py-2 disabled:opacity-40">Previous</button>
                {index < questions.length - 1 ? (
                  <button onClick={() => moveTo(index + 1)} className="rounded-xl bg-emerald-500 px-4 py-2 font-semibold text-slate-950">Next question</button>
                ) : (
                  <button onClick={() => { setRunning(false); setFinished(true); }} className="rounded-xl bg-emerald-500 px-4 py-2 font-semibold text-slate-950">Finish interview</button>
                )}
              </div>
            </div>
          </section>
        )}

        <p className="mt-5 text-xs text-slate-500">Your answers remain in this page session. Copy anything you want to keep before leaving.</p>
      </div>
    </main>
  );
}
