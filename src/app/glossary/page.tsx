"use client";
import {useState} from "react";
const terms=[
["Algorithm","A step-by-step method for solving a problem."],
["API","A way for different software applications to communicate."],
["Array","A collection of values stored in an ordered sequence."],
["Boolean","A data type with two values: true or false."],
["Bug","An error or defect in a program."],
["Class","A blueprint used to create objects in object-oriented programming."],
["Compiler","A program that translates source code into another form."],
["Database","An organized collection of information."],
["Debugging","Finding and fixing errors in a program."],
["Function","A reusable block of code that performs a task."],
["Framework","A reusable structure for building software."],
["Git","A version control system for tracking code changes."],
["HTML","The markup language used to structure web pages."],
["IDE","An application that provides tools for writing and testing code."],
["JavaScript","A programming language widely used for interactive websites."],
["JSON","A text format for storing and exchanging structured data."],
["Loop","A programming structure that repeats instructions."],
["Object","A data structure that groups related properties and methods."],
["Python","A general-purpose programming language known for readable syntax."],
["SQL","A language for managing and querying relational databases."],
["String","A sequence of text characters."],
["Variable","A named place to store a value."],
["Version Control","A system for tracking and managing changes to files."]
];
export default function Glossary(){
 const [q,setQ]=useState("");
 const filtered=terms.filter(([a,b])=>(a+" "+b).toLowerCase().includes(q.toLowerCase()));
 return <main className="min-h-screen bg-[#0b1410] px-4 py-10 text-white sm:px-8"><div className="mx-auto max-w-4xl">
 <a href="/tools" className="text-emerald-400">← Tools Hub</a>
 <p className="mt-9 text-sm font-bold uppercase tracking-widest text-emerald-400">Learn the language of code</p>
 <h1 className="mt-3 text-4xl font-bold">Programming Glossary</h1>
 <p className="mt-3 text-slate-400">Understand essential programming terms in simple language.</p>
 <input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search a programming term..." className="mt-8 w-full rounded-xl border border-white/10 bg-[#14221a] p-4 outline-none focus:border-emerald-400"/>
 <p className="my-5 text-sm text-slate-400">{filtered.length} terms found</p>
 <div className="grid gap-3 sm:grid-cols-2">{filtered.map(([term,meaning])=><article key={term} className="rounded-xl border border-white/10 bg-[#14221a] p-5"><h2 className="font-bold text-emerald-300">{term}</h2><p className="mt-2 text-sm leading-6 text-slate-300">{meaning}</p></article>)}</div>
 {filtered.length===0&&<p className="rounded-xl bg-[#14221a] p-6 text-slate-400">No matching terms found.</p>}
 </div></main>
}
