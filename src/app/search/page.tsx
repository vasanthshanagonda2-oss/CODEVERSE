"use client";
import Link from 'next/link';
import {useState} from "react";

const items=[
["Code Playground","Write and execute programs","/playground","Coding"],
["Learning Roadmap","Explore programming learning paths","/roadmap","Learning"],
["Python Course","Learn Python from the beginning","/learn/python","Courses"],
["SQL Course","Learn databases and SQL","/learn/sql","Courses"],
["All Courses","Explore available courses","/learn","Courses"],
["Coding Quiz","Test your programming knowledge","/quiz","Practice"],
["Flashcards","Revise programming concepts","/flashcards","Practice"],
["DSA Practice","Improve problem-solving skills","/dsa","Practice"],
["Developer Notes","Write and organize notes","/notes","Tools"],
["Code Snippets","Save reusable code","/snippets","Tools"],
["Focus Timer","Stay focused while learning","/focus","Tools"],
["Study Planner","Organize your learning goals","/planner","Tools"],
["Certificates","Create achievement certificates","/certificates","Tools"],
["Projects","Build practical projects","/projects","Build"],
["AI Tutor","Get help understanding code","/tutor","AI"],
["Interview Preparation","Prepare for technical interviews","/interview","Career"],
["Career Roadmap","Explore your developer career","/career","Career"],
["Achievements","View learning achievements","/achievements","Progress"],
["Tools Hub","Explore all Codeverse tools","/tools","Tools"],
];

export default function SearchPage(){
const [query,setQuery]=useState("");
const [category,setCategory]=useState("All");
const categories=["All","Coding","Learning","Courses","Practice","Tools","Build","AI","Career","Progress"];
const results=items.filter(item=>(category==="All"||item[3]===category)&&item.join(" ").toLowerCase().includes(query.toLowerCase()));
return <main className="min-h-screen bg-[#0b1410] px-4 py-10 text-white sm:px-8"><div className="mx-auto max-w-5xl">
<Link href="/" className="text-emerald-400">? Home</Link>
<h1 className="mt-8 text-4xl font-bold">Search Codeverse</h1>
<p className="mt-3 text-slate-400">Find your next lesson, tool or coding activity.</p>
<input autoFocus value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search courses, tools, coding..." className="mt-7 w-full rounded-2xl border border-white/10 bg-[#14221a] p-5 text-lg outline-none focus:border-emerald-400"/>
<div className="mt-5 flex flex-wrap gap-2">{categories.map(c=><button key={c} onClick={()=>setCategory(c)} className={`rounded-full px-4 py-2 text-sm ${category===c?"bg-emerald-500 text-black":"bg-[#14221a] text-slate-300"}`}>{c}</button>)}</div>
<p className="mb-4 mt-8 text-sm text-slate-400">{results.length} results found</p>
<div className="grid gap-3 sm:grid-cols-2">{results.map(item=><Link key={item[2]} href={item[2]} className="rounded-xl border border-white/10 bg-[#14221a] p-5 transition hover:border-emerald-500"><div className="flex items-center justify-between"><h2 className="font-bold">{item[0]}</h2><span className="text-xs text-emerald-400">{item[3]}</span></div><p className="mt-2 text-sm text-slate-400">{item[1]}</p><p className="mt-4 text-sm text-emerald-400">Open ?</p></Link>)}</div>
{results.length===0&&<p className="rounded-xl bg-[#14221a] p-8 text-center text-slate-400">No matching resources. Try another search.</p>}
</div></main>;
}
