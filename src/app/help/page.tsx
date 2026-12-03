/* eslint-disable react/no-unescaped-entities */
"use client";
import {useState} from "react";

const faqs=[
["How do I start learning?","Open the Learning Roadmap, choose a programming language and begin with the first topic."],
["How do I run code?","Open Code Playground, select a language, write your code and press Run."],
["Where can I save my projects?","Visit Projects to create and manage your coding projects."],
["How do I get help with code?","Open AI Tutor and ask your programming question."],
["Where are my notes saved?","Developer Notes currently saves notes in this browser using local storage."],
["How do I track learning progress?","Use the Roadmap and Study Planner to track completed topics and goals."],
["Can I use Codeverse on mobile?","Codeverse pages are designed to adapt to different screen sizes. Some features may vary by device."],
["How do I practise programming?","Try Coding Quizzes, Flashcards, DSA Practice and coding challenges."]
];

export default function HelpPage(){
const [query,setQuery]=useState("");
const [open,setOpen]=useState<number|null>(null);
const results=faqs.filter(([q,a])=>(q+" "+a).toLowerCase().includes(query.toLowerCase()));
return <main className="min-h-screen bg-[#0b1410] px-4 py-10 text-white sm:px-8"><div className="mx-auto max-w-4xl">
<a href="/tools" className="text-emerald-400">? Tools Hub</a>
<header className="mt-9"><p className="text-sm font-bold uppercase tracking-widest text-emerald-400">We're here to help</p><h1 className="mt-3 text-4xl font-bold">Codeverse Help Center</h1><p className="mt-3 text-slate-400">Find answers and get back to building.</p></header>
<input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search questions..." className="mt-8 w-full rounded-xl border border-white/10 bg-[#14221a] p-4 outline-none focus:border-emerald-400"/>
<h2 className="mb-4 mt-8 text-xl font-bold">Frequently asked questions</h2>
<div className="space-y-3">{results.map(([q,a])=>{const i=faqs.findIndex(x=>x[0]===q);return <section key={q} className="rounded-xl border border-white/10 bg-[#14221a]"><button onClick={()=>setOpen(open===i?null:i)} className="flex w-full items-center justify-between gap-4 p-5 text-left font-semibold">{q}<span className="text-emerald-400">{open===i?"-":"+"}</span></button>{open===i&&<p className="border-t border-white/10 p-5 text-sm leading-7 text-slate-300">{a}</p>}</section>})}
{results.length===0&&<p className="rounded-xl bg-[#14221a] p-6 text-slate-400">No matching questions found.</p>}</div>
<div className="mt-8 rounded-2xl border border-emerald-900 bg-[#14221a] p-6"><h2 className="text-lg font-bold">Still need help?</h2><p className="mt-2 text-sm text-slate-400">Visit the AI Tutor for programming guidance.</p><a href="/tutor" className="mt-4 inline-block rounded-lg bg-emerald-500 px-5 py-3 font-bold text-black">Open AI Tutor ?</a></div>
</div></main>;
}
