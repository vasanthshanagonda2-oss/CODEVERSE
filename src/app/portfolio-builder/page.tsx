"use client";

import { useState } from "react";

export default function PortfolioBuilderPage() {
  const [name, setName] = useState("Your Name");
  const [role, setRole] = useState("Aspiring Software Developer");
  const [about, setAbout] = useState("Write a short introduction about yourself, your interests and your goals.");
  const [skills, setSkills] = useState("HTML, CSS, JavaScript, React, Python");
  const [projects, setProjects] = useState("My First Project | A project that demonstrates my skills | https://github.com/");
  const [email, setEmail] = useState("");
  const [github, setGithub] = useState("");
  const [linkedin, setLinkedin] = useState("");

  const projectList = projects.split("\n").filter(Boolean).map(line => {
    const [title, description, url] = line.split("|").map(x => x.trim());
    return { title, description, url };
  });

  const field = "w-full rounded-xl border border-slate-700 bg-slate-950 p-3 text-white";

  return (
    <main className="min-h-screen bg-slate-950 px-5 py-12 text-white">
      <div className="mx-auto max-w-6xl">
        <a href="/all-tools" className="text-sm text-emerald-400">← All Tools</a>
        <h1 className="mt-6 text-3xl font-bold">Developer Portfolio Builder</h1>
        <p className="mt-2 text-slate-400">Create a portfolio preview using your skills, projects and profile details.</p>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <section className="space-y-4 rounded-2xl border border-slate-800 bg-slate-900 p-5">
            <h2 className="text-xl font-semibold">Your information</h2>
            <label className="block text-sm text-slate-400">Full name</label>
            <input value={name} onChange={e => setName(e.target.value)} className={field} />
            <label className="block text-sm text-slate-400">Professional headline</label>
            <input value={role} onChange={e => setRole(e.target.value)} className={field} />
            <label className="block text-sm text-slate-400">About you</label>
            <textarea value={about} onChange={e => setAbout(e.target.value)} rows={5} className={field} />
            <label className="block text-sm text-slate-400">Skills (comma separated)</label>
            <textarea value={skills} onChange={e => setSkills(e.target.value)} rows={3} className={field} />
            <label className="block text-sm text-slate-400">Projects (one per line: title | description | URL)</label>
            <textarea value={projects} onChange={e => setProjects(e.target.value)} rows={5} className={field} />
            <label className="block text-sm text-slate-400">Email</label>
            <input type="email" value={email} onChange={e => setEmail(e.target.value)} className={field} />
            <label className="block text-sm text-slate-400">GitHub URL</label>
            <input value={github} onChange={e => setGithub(e.target.value)} className={field} />
            <label className="block text-sm text-slate-400">LinkedIn URL</label>
            <input value={linkedin} onChange={e => setLinkedin(e.target.value)} className={field} />
            <button onClick={() => window.print()} className="w-full rounded-xl bg-emerald-500 p-3 font-semibold text-slate-950">Print / Save as PDF</button>
          </section>

          <section className="min-w-0 rounded-2xl border border-slate-800 bg-slate-900 p-6">
            <div id="portfolio-preview" className="space-y-7">
              <header className="border-b border-slate-700 pb-6">
                <p className="text-sm font-semibold uppercase tracking-widest text-emerald-400">Developer Portfolio</p>
                <h2 className="mt-3 text-3xl font-bold">{name || "Your Name"}</h2>
                <p className="mt-2 text-lg text-slate-400">{role}</p>
              </header>
              <section>
                <h3 className="text-xl font-semibold">About Me</h3>
                <p className="mt-3 whitespace-pre-wrap leading-7 text-slate-300">{about}</p>
              </section>
              <section>
                <h3 className="text-xl font-semibold">Skills</h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {skills.split(",").filter(x => x.trim()).map(skill => (
                    <span key={skill} className="rounded-full bg-emerald-500/10 px-3 py-2 text-sm text-emerald-300">{skill.trim()}</span>
                  ))}
                </div>
              </section>
              <section>
                <h3 className="text-xl font-semibold">Projects</h3>
                <div className="mt-3 space-y-3">
                  {projectList.map((project, i) => (
                    <article key={i} className="rounded-xl border border-slate-700 p-4">
                      <h4 className="font-semibold">{project.title || "Project"}</h4>
                      <p className="mt-2 text-sm text-slate-400">{project.description}</p>
                      {project.url && <a href={project.url} target="_blank" rel="noopener noreferrer" className="mt-2 block break-all text-sm text-emerald-400">{project.url}</a>}
                    </article>
                  ))}
                </div>
              </section>
              <section>
                <h3 className="text-xl font-semibold">Contact</h3>
                <div className="mt-3 space-y-2 break-all text-sm text-slate-300">
                  {email && <p>Email: {email}</p>}
                  {github && <p>GitHub: {github}</p>}
                  {linkedin && <p>LinkedIn: {linkedin}</p>}
                </div>
              </section>
            </div>
          </section>
        </div>
      </div>
      <style jsx global>{`
        @media print {
          body { background: white !important; color: #111827 !important; }
          body * { visibility: hidden; }
          #portfolio-preview, #portfolio-preview * { visibility: visible; }
          #portfolio-preview { position: absolute; left: 0; top: 0; width: 100%; padding: 24px; color: #111827 !important; }
          #portfolio-preview a { color: #047857 !important; }
          #portfolio-preview article { break-inside: avoid; }
        }
      `}</style>
    </main>
  );
}
