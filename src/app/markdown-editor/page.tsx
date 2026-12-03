"use client";
import {useState} from "react";

const initial="# Welcome to Codeverse\n\nWrite **Markdown** and see your preview instantly.\n\n## Getting started\n\n- Write headings\n- Add lists\n- Create `inline code`\n\n```javascript\nfunction hello() {\n  return \"Hello Codeverse!\";\n}\n```\n\n> Keep learning. Keep building.\n";

function renderMarkdown(md:string){
 return md.split("\n").map((line,i)=>{
  if(line.startsWith("### "))return <h3 key={i} className="mb-2 mt-4 text-lg font-bold">{line.slice(4)}</h3>;
  if(line.startsWith("## "))return <h2 key={i} className="mb-3 mt-5 text-xl font-bold">{line.slice(3)}</h2>;
  if(line.startsWith("# "))return <h1 key={i} className="mb-4 mt-2 text-3xl font-bold">{line.slice(2)}</h1>;
  if(line.startsWith("> "))return <blockquote key={i} className="my-3 border-l-4 border-emerald-400 pl-4 text-slate-400">{line.slice(2)}</blockquote>;
  if(line.startsWith("- "))return <li key={i} className="ml-5 list-disc">{line.slice(2)}</li>;
  if(line.startsWith("```"))return null;
  if(line.trim()==="")return <div key={i} className="h-3"/>;
  return <p key={i} className="leading-7">{line.split(/(\*\*.*?\*\*|`.*?`|\*.*?\*)/g).map((part,j)=>part.startsWith("**")&&part.endsWith("**")?<strong key={j}>{part.slice(2,-2)}</strong>:part.startsWith("`")&&part.endsWith("`")?<code key={j} className="rounded bg-black/30 px-1 text-emerald-300">{part.slice(1,-1)}</code>:part.startsWith("*")&&part.endsWith("*")?<em key={j}>{part.slice(1,-1)}</em>:part)}</p>;
 });
}

export default function MarkdownEditor(){
 const [content,setContent]=useState(initial);
 const [saved,setSaved]=useState(false);
 function save(){try{localStorage.setItem("codeverse_markdown",content);setSaved(true);}catch{setSaved(false);}}
 function load(){try{setContent(localStorage.getItem("codeverse_markdown")||initial);setSaved(false);}catch{}}
 function download(){const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([content],{type:"text/markdown"}));a.download="codeverse-notes.md";a.click();URL.revokeObjectURL(a.href);}
 return <main className="min-h-screen bg-[#0b1410] px-4 py-10 text-white sm:px-8"><div className="mx-auto max-w-6xl">
 <a href="/tools" className="text-emerald-400">← Tools Hub</a>
 <p className="mt-9 text-sm font-bold uppercase tracking-widest text-emerald-400">Write and preview</p>
 <h1 className="mt-3 text-4xl font-bold">Markdown Editor</h1>
 <p className="mt-3 text-slate-400">Create formatted notes and documentation.</p>
 <div className="mt-7 flex flex-wrap gap-3"><button onClick={save} className="rounded-lg bg-emerald-500 px-5 py-3 font-bold text-black">Save locally</button><button onClick={load} className="rounded-lg border border-white/15 px-5 py-3">Load saved</button><button onClick={download} className="rounded-lg border border-white/15 px-5 py-3">Download .md</button>{saved&&<span className="self-center text-sm text-emerald-400">✓ Saved in this browser</span>}</div>
 <div className="mt-6 grid gap-5 lg:grid-cols-2">
 <section><h2 className="mb-3 font-bold">Markdown</h2><textarea value={content} onChange={e=>{setContent(e.target.value);setSaved(false)}} spellCheck={false} className="min-h-[500px] w-full rounded-xl border border-white/10 bg-[#14221a] p-5 font-mono text-sm leading-7 outline-none focus:border-emerald-400"/></section>
 <section><h2 className="mb-3 font-bold">Live Preview</h2><article className="min-h-[500px] overflow-auto rounded-xl border border-white/10 bg-[#14221a] p-5">{renderMarkdown(content)}</article></section>
 </div>
 </div></main>
}
