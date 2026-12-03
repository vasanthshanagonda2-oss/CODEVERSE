"use client";

import { useState } from "react";

export default function CoverLetterBuilder() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [company, setCompany] = useState("");
  const [position, setPosition] = useState("");
  const [hiringManager, setHiringManager] = useState("Hiring Manager");
  const [skills, setSkills] = useState("");
  const [experience, setExperience] = useState("");
  const [motivation, setMotivation] = useState("");
  const [closing, setClosing] = useState("Sincerely");

  const input = "w-full rounded-xl border border-slate-700 bg-slate-950 p-3 text-white outline-none focus:border-emerald-400";

  return (
    <main className="min-h-screen bg-slate-950 px-5 py-10 text-white">
      <div className="mx-auto max-w-6xl">
        <a href="/all-tools" className="text-sm text-emerald-400">← All Tools</a>
        <h1 className="mt-6 text-3xl font-bold">Cover Letter Builder</h1>
        <p className="mt-2 text-slate-400">Create a professional job application letter with a live preview.</p>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <section className="space-y-4 rounded-2xl border border-slate-800 bg-slate-900 p-5">
            <h2 className="text-xl font-semibold">Your details</h2>
            <input className={input} placeholder="Your full name" value={name} onChange={e => setName(e.target.value)} />
            <input className={input} placeholder="Email address" value={email} onChange={e => setEmail(e.target.value)} />
            <input className={input} placeholder="Phone number" value={phone} onChange={e => setPhone(e.target.value)} />
            <h2 className="pt-3 text-xl font-semibold">Job details</h2>
            <input className={input} placeholder="Company name" value={company} onChange={e => setCompany(e.target.value)} />
            <input className={input} placeholder="Job position" value={position} onChange={e => setPosition(e.target.value)} />
            <input className={input} placeholder="Hiring manager (optional)" value={hiringManager} onChange={e => setHiringManager(e.target.value)} />
            <h2 className="pt-3 text-xl font-semibold">Your application</h2>
            <textarea className={input} rows={3} placeholder="Your most relevant skills" value={skills} onChange={e => setSkills(e.target.value)} />
            <textarea className={input} rows={4} placeholder="Your experience, projects or achievements" value={experience} onChange={e => setExperience(e.target.value)} />
            <textarea className={input} rows={4} placeholder="Why do you want this role and company?" value={motivation} onChange={e => setMotivation(e.target.value)} />
            <select className={input} value={closing} onChange={e => setClosing(e.target.value)}>
              <option>Sincerely</option>
              <option>Best regards</option>
              <option>Kind regards</option>
            </select>
            <button onClick={() => window.print()} className="w-full rounded-xl bg-emerald-500 p-3 font-semibold text-slate-950">Print / Save as PDF</button>
          </section>

          <section className="rounded-2xl border border-slate-800 bg-white p-6 text-slate-900 sm:p-9">
            <article id="cover-letter" className="space-y-6">
              <header className="border-b border-slate-200 pb-5">
                <h2 className="text-2xl font-bold">{name || "Your Name"}</h2>
                <p className="mt-2 text-sm text-slate-600">{email}{email && phone ? " | " : ""}{phone}</p>
              </header>
              <p className="text-sm text-slate-600">{new Date().toLocaleDateString()}</p>
              <div className="text-sm">
                <p className="font-semibold">{hiringManager || "Hiring Manager"}</p>
                <p>{company || "Company Name"}</p>
              </div>
              <h3 className="text-lg font-bold">Application for {position || "[Job Position]"}</h3>
              <p>Dear {hiringManager || "Hiring Manager"},</p>
              <p className="whitespace-pre-wrap leading-7">{motivation || "I am writing to express my interest in this opportunity. Explain why this role and company interest you."}</p>
              <p className="whitespace-pre-wrap leading-7">{experience || "Describe your relevant experience, projects and achievements."}</p>
              <p className="whitespace-pre-wrap leading-7">{skills || "Highlight the skills and strengths that make you suitable for this position."}</p>
              <p className="leading-7">Thank you for considering my application. I would welcome the opportunity to discuss how I can contribute to your team.</p>
              <div className="pt-4">
                <p>{closing},</p>
                <p className="mt-2 font-semibold">{name || "Your Name"}</p>
              </div>
            </article>
          </section>
        </div>
      </div>
      <style jsx global>{`
        @media print {
          body { background: white !important; }
          body * { visibility: hidden; }
          #cover-letter, #cover-letter * { visibility: visible; }
          #cover-letter { position: absolute; inset: 0; width: 100%; padding: 30px; color: #111827 !important; }
        }
      `}</style>
    </main>
  );
}
