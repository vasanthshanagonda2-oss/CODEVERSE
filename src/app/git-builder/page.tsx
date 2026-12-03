"use client";

import { useState } from "react";

const workflows = [
  { name: "Start a repository", description: "Initialize Git in your project folder.", commands: ["git init"] },
  { name: "First commit", description: "Stage all files and create your first commit.", commands: ["git add .", 'git commit -m "Initial commit"'] },
  { name: "Connect GitHub", description: "Connect your local project to a remote repository.", commands: ["git remote add origin <repository-url>", "git branch -M main", "git push -u origin main"] },
  { name: "Save changes", description: "Stage and commit your latest changes.", commands: ["git add .", 'git commit -m "Describe your changes"'] },
  { name: "Push changes", description: "Upload commits to the remote repository.", commands: ["git push origin main"] },
  { name: "Pull changes", description: "Download and integrate remote changes.", commands: ["git pull origin main"] },
  { name: "Create a branch", description: "Create and switch to a new branch.", commands: ["git switch -c <branch-name>"] },
  { name: "Merge a branch", description: "Merge another branch into your current branch.", commands: ["git merge <branch-name>"] },
  { name: "Check status", description: "See changed, staged and untracked files.", commands: ["git status"] },
  { name: "View history", description: "Display a compact commit history.", commands: ["git log --oneline --graph --decorate --all"] },
  { name: "Clone a project", description: "Download a remote repository.", commands: ["git clone <repository-url>"] },
  { name: "Undo last commit safely", description: "Create a new commit that reverses the previous commit.", commands: ["git revert HEAD"] }
];

export default function GitBuilderPage() {
  const [selected, setSelected] = useState(0);
  const [copied, setCopied] = useState(false);
  const workflow = workflows[selected];

  async function copy() {
    await navigator.clipboard.writeText(workflow.commands.join("\n"));
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  }

  return (
    <main className="min-h-screen bg-slate-950 px-5 py-12 text-white">
      <div className="mx-auto max-w-5xl">
        <a href="/all-tools" className="text-sm text-emerald-400">← All Tools</a>
        <h1 className="mt-6 text-3xl font-bold">Git Command Builder</h1>
        <p className="mt-2 text-slate-400">Choose a Git workflow and get commands ready to copy.</p>

        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {workflows.map((item, index) => (
            <button key={item.name} onClick={() => { setSelected(index); setCopied(false); }}
              className={`rounded-xl border p-4 text-left transition ${selected === index ? "border-emerald-500 bg-emerald-500/10" : "border-slate-800 bg-slate-900 hover:border-slate-600"}`}>
              <span className="font-semibold">{item.name}</span>
              <span className="mt-2 block text-sm text-slate-400">{item.description}</span>
            </button>
          ))}
        </div>

        <section className="mt-8 rounded-2xl border border-slate-800 bg-slate-900 p-6">
          <h2 className="text-xl font-semibold">{workflow.name}</h2>
          <p className="mt-2 text-sm text-slate-400">{workflow.description}</p>
          <pre className="mt-5 overflow-x-auto rounded-xl bg-slate-950 p-5 text-sm leading-8 text-emerald-300">{workflow.commands.join("\n")}</pre>
          <button onClick={copy} className="mt-5 rounded-xl bg-emerald-500 px-5 py-3 font-semibold text-slate-950">
            {copied ? "Copied!" : "Copy Commands"}
          </button>
        </section>

        <p className="mt-6 text-xs text-amber-400">Commands are provided for reference only. Review them before running, especially commands that change branches or repository history.</p>
      </div>
    </main>
  );
}
