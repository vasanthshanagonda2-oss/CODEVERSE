/* eslint-disable react-hooks/set-state-in-effect */
"use client";

import { useEffect, useMemo, useState } from "react";

type Job = {
  id: string;
  company: string;
  role: string;
  status: string;
  date: string;
  deadline: string;
  notes: string;
};

const statuses = ["Interested", "Applied", "Assessment", "Interview", "Offer", "Rejected"];

export default function JobTrackerPage() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [company, setCompany] = useState("");
  const [role, setRole] = useState("");
  const [status, setStatus] = useState("Interested");
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [deadline, setDeadline] = useState("");
  const [notes, setNotes] = useState("");
  const [filter, setFilter] = useState("All");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("codeverse-job-applications");
      if (saved) setJobs(JSON.parse(saved));
    } catch {
      setJobs([]);
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (ready) localStorage.setItem("codeverse-job-applications", JSON.stringify(jobs));
  }, [jobs, ready]);

  function addJob() {
    if (!company.trim() || !role.trim()) return;
    setJobs(current => [{
      id: crypto.randomUUID(),
      company: company.trim(),
      role: role.trim(),
      status,
      date,
      deadline,
      notes: notes.trim()
    }, ...current]);
    setCompany("");
    setRole("");
    setStatus("Interested");
    setDeadline("");
    setNotes("");
  }

  const visible = useMemo(
    () => jobs.filter(job => filter === "All" || job.status === filter),
    [jobs, filter]
  );

  const input = "w-full rounded-xl border border-slate-700 bg-slate-950 p-3 text-white";

  return (
    <main className="min-h-screen bg-slate-950 px-5 py-10 text-white">
      <div className="mx-auto max-w-5xl">
        <a href="/all-tools" className="text-sm text-emerald-400">? All Tools</a>
        <h1 className="mt-6 text-3xl font-bold">Job Application Tracker</h1>
        <p className="mt-2 text-slate-400">Keep your applications, interviews and follow-ups organized.</p>

        <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-3">
          {statuses.map(s => (
            <div key={s} className="rounded-xl border border-slate-800 bg-slate-900 p-4">
              <p className="text-sm text-slate-400">{s}</p>
              <p className="mt-1 text-2xl font-bold">{jobs.filter(j => j.status === s).length}</p>
            </div>
          ))}
        </div>

        <section className="mt-7 space-y-3 rounded-2xl border border-slate-800 bg-slate-900 p-5">
          <h2 className="text-xl font-semibold">Add an application</h2>
          <div className="grid gap-3 sm:grid-cols-2">
            <input className={input} placeholder="Company name" value={company} onChange={e => setCompany(e.target.value)} />
            <input className={input} placeholder="Job title / role" value={role} onChange={e => setRole(e.target.value)} />
            <select className={input} value={status} onChange={e => setStatus(e.target.value)}>
              {statuses.map(s => <option key={s}>{s}</option>)}
            </select>
            <input className={input} type="date" value={date} onChange={e => setDate(e.target.value)} />
            <input className={input} type="date" value={deadline} onChange={e => setDeadline(e.target.value)} aria-label="Follow-up date" />
          </div>
          <textarea className={input} rows={3} placeholder="Notes, contact details or next steps..." value={notes} onChange={e => setNotes(e.target.value)} />
          <button onClick={addJob} disabled={!company.trim() || !role.trim()} className="rounded-xl bg-emerald-500 px-5 py-3 font-semibold text-slate-950 disabled:opacity-40">Add application</button>
        </section>

        <section className="mt-8">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-xl font-semibold">Your applications ({visible.length})</h2>
            <select className="rounded-xl border border-slate-700 bg-slate-900 p-2" value={filter} onChange={e => setFilter(e.target.value)}>
              <option>All</option>
              {statuses.map(s => <option key={s}>{s}</option>)}
            </select>
          </div>

          {visible.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-700 p-10 text-center text-slate-400">No applications here yet. Add your first application above.</div>
          ) : (
            <div className="space-y-3">
              {visible.map(job => (
                <article key={job.id} className="rounded-2xl border border-slate-800 bg-slate-900 p-5">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h3 className="text-lg font-semibold">{job.role}</h3>
                      <p className="text-slate-400">{job.company}</p>
                    </div>
                    <button onClick={() => setJobs(current => current.filter(j => j.id !== job.id))} className="text-sm text-red-400">Delete</button>
                  </div>
                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    <label className="text-sm text-slate-400">Status
                      <select className={`${input} mt-1`} value={job.status} onChange={e => setJobs(current => current.map(j => j.id === job.id ? {...j, status: e.target.value} : j))}>
                        {statuses.map(s => <option key={s}>{s}</option>)}
                      </select>
                    </label>
                    <label className="text-sm text-slate-400">Follow-up date
                      <input className={`${input} mt-1`} type="date" value={job.deadline} onChange={e => setJobs(current => current.map(j => j.id === job.id ? {...j, deadline: e.target.value} : j))} />
                    </label>
                  </div>
                  <p className="mt-3 text-xs text-slate-500">Added: {job.date || "Not specified"}</p>
                  {job.notes && <p className="mt-3 whitespace-pre-wrap text-sm text-slate-300">{job.notes}</p>}
                </article>
              ))}
            </div>
          )}
        </section>
        <p className="mt-8 text-xs text-slate-500">Your applications are saved in this browser only. They are not synced to an account or cloud database.</p>
      </div>
    </main>
  );
}
