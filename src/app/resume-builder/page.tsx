"use client";

import { useState } from "react";

export default function ResumeBuilderPage() {
  const [name, setName] = useState("");
  const [title, setTitle] = useState("Software Developer");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [location, setLocation] = useState("");
  const [summary, setSummary] = useState("");
  const [skills, setSkills] = useState("");
  const [education, setEducation] = useState("");
  const [experience, setExperience] = useState("");
  const [projects, setProjects] = useState("");
  const [certifications, setCertifications] = useState("");

  const input = "w-full rounded-xl border border-slate-700 bg-slate-950 p-3 text-white outline-none focus:border-emerald-400";

  return (
    <main className="min-h-screen bg-slate-950 px-5 py-10 text-white">
      <div className="mx-auto max-w-6xl">
        <a href="/all-tools" className="text-sm text-emerald-400">← All Tools</a>
        <h1 className="mt-6 text-3xl font-bold">Professional Resume Builder</h1>
        <p className="mt-2 text-slate-400">Build a clean resume and print it or save it as a PDF.</p>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <section className="space-y-4 rounded-2xl border border-slate-800 bg-slate-900 p-5">
            <h2 className="text-xl font-semibold">Personal details</h2>
            <input className={input} placeholder="Full name" value={name} onChange={e => setName(e.target.value)} />
            <input className={input} placeholder="Professional title" value={title} onChange={e => setTitle(e.target.value)} />
            <input className={input} placeholder="Email address" value={email} onChange={e => setEmail(e.target.value)} />
            <input className={input} placeholder="Phone number" value={phone} onChange={e => setPhone(e.target.value)} />
            <input className={input} placeholder="City, country" value={location} onChange={e => setLocation(e.target.value)} />

            <h2 className="pt-3 text-xl font-semibold">Resume sections</h2>
            <label className="block text-sm text-slate-400">Professional summary</label>
            <textarea className={input} rows={4} value={summary} onChange={e => setSummary(e.target.value)} placeholder="Write a short professional introduction..." />
            <label className="block text-sm text-slate-400">Skills (one per line)</label>
            <textarea className={input} rows={4} value={skills} onChange={e => setSkills(e.target.value)} placeholder={"JavaScript\nPython\nReact\nSQL"} />
            <label className="block text-sm text-slate-400">Work experience (one role per section)</label>
            <textarea className={input} rows={5} value={experience} onChange={e => setExperience(e.target.value)} placeholder={"Job title | Company | Dates\nDescribe your responsibilities and achievements..."} />
            <label className="block text-sm text-slate-400">Education</label>
            <textarea className={input} rows={4} value={education} onChange={e => setEducation(e.target.value)} placeholder={"Degree | Institution | Year\nRelevant coursework or achievements..."} />
            <label className="block text-sm text-slate-400">Projects</label>
            <textarea className={input} rows={4} value={projects} onChange={e => setProjects(e.target.value)} placeholder={"Project name | Technologies\nDescribe what you built and its impact..."} />
            <label className="block text-sm text-slate-400">Certifications</label>
            <textarea className={input} rows={3} value={certifications} onChange={e => setCertifications(e.target.value)} placeholder="Certification name and issuing organization..." />

            <button onClick={() => window.print()} className="w-full rounded-xl bg-emerald-500 p-3 font-semibold text-slate-950">Print / Save as PDF</button>
          </section>

          <section className="min-w-0 rounded-2xl border border-slate-200 bg-white p-6 text-slate-900 sm:p-9">
            <article id="resume-preview" className="space-y-6">
              <header className="border-b-2 border-slate-800 pb-5">
                <h2 className="text-3xl font-bold">{name || "Your Name"}</h2>
                <p className="mt-1 text-lg text-slate-600">{title}</p>
                <p className="mt-3 break-words text-sm text-slate-600">
                  {[email, phone, location].filter(Boolean).join(" • ") || "Email • Phone • Location"}
                </p>
              </header>

              {summary && <section>
                <h3 className="border-b border-slate-300 pb-2 text-sm font-bold uppercase tracking-wider">Professional Summary</h3>
                <p className="mt-3 whitespace-pre-wrap text-sm leading-6">{summary}</p>
              </section>}

              {skills && <section>
                <h3 className="border-b border-slate-300 pb-2 text-sm font-bold uppercase tracking-wider">Skills</h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {skills.split("\n").filter(x => x.trim()).map((skill, i) => <span key={i} className="rounded bg-slate-100 px-3 py-1 text-sm">{skill}</span>)}
                </div>
              </section>}

              {experience && <section>
                <h3 className="border-b border-slate-300 pb-2 text-sm font-bold uppercase tracking-wider">Experience</h3>
                <p className="mt-3 whitespace-pre-wrap text-sm leading-6">{experience}</p>
              </section>}

              {projects && <section>
                <h3 className="border-b border-slate-300 pb-2 text-sm font-bold uppercase tracking-wider">Projects</h3>
                <p className="mt-3 whitespace-pre-wrap text-sm leading-6">{projects}</p>
              </section>}

              {education && <section>
                <h3 className="border-b border-slate-300 pb-2 text-sm font-bold uppercase tracking-wider">Education</h3>
                <p className="mt-3 whitespace-pre-wrap text-sm leading-6">{education}</p>
              </section>}

              {certifications && <section>
                <h3 className="border-b border-slate-300 pb-2 text-sm font-bold uppercase tracking-wider">Certifications</h3>
                <p className="mt-3 whitespace-pre-wrap text-sm leading-6">{certifications}</p>
              </section>}
            </article>
          </section>
        </div>
      </div>

      <style jsx global>{`
        @media print {
          @page { size: A4; margin: 14mm; }
          body { background: white !important; }
          body * { visibility: hidden; }
          #resume-preview, #resume-preview * { visibility: visible; }
          #resume-preview { position: absolute; left: 0; top: 0; width: 100%; padding: 0; color: #111827 !important; }
          #resume-preview section, #resume-preview header { break-inside: avoid; }
        }
      `}</style>
    </main>
  );
}
