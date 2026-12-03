"use client";
import {useState} from "react";

export default function TextConverter(){
 const [input,I]=useState("");
 const words=input.trim()?input.trim().split(/\s+/).length:0;
 const cases=[
 ["UPPERCASE",input.toUpperCase()],
 ["lowercase",input.toLowerCase()],
 ["Title Case",input.toLowerCase().replace(/\b\w/g,c=>c.toUpperCase())],
 ["Sentence case",input.toLowerCase().replace(/(^\s*\w|[.!?]\s+\w)/g,c=>c.toUpperCase())],
 ["camelCase",input.toLowerCase().replace(/[^a-zA-Z0-9]+(.)/g,(_,c)=>c.toUpperCase())],
 ["snake_case",input.trim().toLowerCase().replace(/[^a-zA-Z0-9]+/g,"_").replace(/^_|_$/g,"")],
 ["kebab-case",input.trim().toLowerCase().replace(/[^a-zA-Z0-9]+/g,"-").replace(/^-|-$/g,"")],
 ["PascalCase",input.toLowerCase().replace(/[^a-zA-Z0-9]+(.)?/g,(_,c)=>c?c.toUpperCase():"").replace(/^./,c=>c.toUpperCase())]
 ];
 return <main className="min-h-screen bg-[#0b1410] px-4 py-10 text-white sm:px-8"><div className="mx-auto max-w-5xl">
 <a href="/all-tools" className="text-emerald-400">← All Tools</a>
 <h1 className="mt-8 text-4xl font-bold">Text Case Converter</h1>
 <p className="mt-3 text-slate-400">Transform text into different writing and programming formats.</p>
 <section className="mt-8 rounded-2xl border border-white/10 bg-[#14221a] p-5">
 <label className="text-sm font-bold">Enter your text</label>
 <textarea value={input} onChange={e=>I(e.target.value)} rows={6} placeholder="Type or paste your text here..." className="mt-3 w-full rounded-xl bg-[#0b1410] p-4 text-sm outline-none focus:ring-1 focus:ring-emerald-400"/>
 <div className="mt-3 flex flex-wrap gap-5 text-xs text-slate-400"><span>Characters: {input.length}</span><span>Words: {words}</span><span>Lines: {input?input.split("\n").length:0}</span></div>
 <button onClick={()=>I("")} className="mt-4 rounded-lg border border-white/20 px-4 py-2 text-sm">Clear text</button>
 </section>
 <div className="mt-6 grid gap-4 sm:grid-cols-2">{cases.map(([name,value])=><section key={name} className="rounded-xl border border-white/10 bg-[#14221a] p-4"><div className="flex items-center justify-between gap-2"><h2 className="font-bold text-emerald-300">{name}</h2><button onClick={()=>navigator.clipboard.writeText(value)} disabled={!input} className="rounded-lg bg-emerald-500 px-3 py-2 text-xs font-bold text-black disabled:opacity-40">Copy</button></div><p className="mt-3 min-h-10 break-words text-sm text-slate-300">{value||"Your converted text appears here."}</p></section>)}</div>
 </div></main>
}
