"use client";

import { useState } from "react";

export default function ReadmeGeneratorPage() {
  const [name, setName] = useState("My Awesome Project");
  const [description, setDescription] = useState("A short description of my project.");
  const [features, setFeatures] = useState("Easy to use\nResponsive design\nFast performance");
  const [tech, setTech] = useState("Next.js\nTypeScript\nTailwind CSS");
  const [install, setInstall] = useState("npm install");
  const [run, setRun] = useState("npm run dev");
  const [author, setAuthor] = useState("");

  const readme = `# ${name}

${description}

## Features

${features.split("\n").filter(Boolean).map(x => `- ${x}`).join("\n")}

## Built With

${tech.split("\n").filter(Boolean).map(x => `- ${x}`).join("\n")}

## Getting Started

### Installation

\`\`\`bash
${install}
\`\`\`

### Run the project

\`\`\`bash
${run}
\`\`\`

## Usage

Add instructions explaining how to use your project.

## Contributing

Contributions are welcome. Fork the repository and submit a pull request.

## License

Choose and add an appropriate license for your project.
${author ? `\n## Author\n\n${author}\n` : ""}
`;

  async function copy() {
    await navigator.clipboard.writeText(readme);
    alert("README copied!");
  }

  function download() {
    const blob = new Blob([readme], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "README.md";
    a.click();
    URL.revokeObjectURL(url);
  }

  const field = "w-full rounded-xl border border-slate-700 bg-slate-950 p-3 text-white";

  return (
    <main className="min-h-screen bg-slate-950 px-5 py-12 text-white">
      <div className="mx-auto max-w-6xl">
        <a href="/all-tools" className="text-sm text-emerald-400">← All Tools</a>
        <h1 className="mt-6 text-3xl font-bold">README Generator</h1>
        <p className="mt-2 text-slate-400">Create a professional README.md for your GitHub projects.</p>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <section className="space-y-4 rounded-2xl border border-slate-800 bg-slate-900 p-5">
            <h2 className="text-xl font-semibold">Project details</h2>
            <label className="block text-sm text-slate-400">Project name</label>
            <input value={name} onChange={e => setName(e.target.value)} className={field} />
            <label className="block text-sm text-slate-400">Description</label>
            <textarea value={description} onChange={e => setDescription(e.target.value)} rows={3} className={field} />
            <label className="block text-sm text-slate-400">Features (one per line)</label>
            <textarea value={features} onChange={e => setFeatures(e.target.value)} rows={5} className={field} />
            <label className="block text-sm text-slate-400">Technologies (one per line)</label>
            <textarea value={tech} onChange={e => setTech(e.target.value)} rows={4} className={field} />
            <label className="block text-sm text-slate-400">Installation command</label>
            <input value={install} onChange={e => setInstall(e.target.value)} className={field} />
            <label className="block text-sm text-slate-400">Run command</label>
            <input value={run} onChange={e => setRun(e.target.value)} className={field} />
            <label className="block text-sm text-slate-400">Author (optional)</label>
            <input value={author} onChange={e => setAuthor(e.target.value)} className={field} />
          </section>

          <section className="min-w-0 rounded-2xl border border-slate-800 bg-slate-900 p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-xl font-semibold">README preview</h2>
              <div className="flex gap-2">
                <button onClick={copy} className="rounded-lg bg-slate-800 px-3 py-2 text-sm">Copy</button>
                <button onClick={download} className="rounded-lg bg-emerald-500 px-3 py-2 text-sm font-semibold text-slate-950">Download</button>
              </div>
            </div>
            <pre className="mt-5 max-h-[700px] overflow-auto whitespace-pre-wrap break-words rounded-xl bg-slate-950 p-4 text-sm leading-7 text-slate-300">{readme}</pre>
          </section>
        </div>
      </div>
    </main>
  );
}
