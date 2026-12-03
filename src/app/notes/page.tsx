/* eslint-disable react-hooks/set-state-in-effect */
"use client";
import {useEffect,useState} from "react";

type Note={id:string;title:string;body:string;updated:number};

export default function NotesPage(){
const [notes,setNotes]=useState<Note[]>([]);
const [active,setActive]=useState("");
const [search,setSearch]=useState("");
const [loaded,setLoaded]=useState(false);

useEffect(()=>{try{setNotes(JSON.parse(localStorage.getItem("codeverse_notes")||"[]"));}catch{}setLoaded(true)},[]);
useEffect(()=>{if(loaded)localStorage.setItem("codeverse_notes",JSON.stringify(notes))},[notes,loaded]);

const current=notes.find(n=>n.id===active);
function create(){const n={id:crypto.randomUUID(),title:"New note",body:"",updated:Date.now()};setNotes(old=>[n,...old]);setActive(n.id);}
function update(field:"title"|"body",value:string){setNotes(old=>old.map(n=>n.id===active?{...n,[field]:value,updated:Date.now()}:n))}
function remove(id:string){setNotes(old=>old.filter(n=>n.id!==id));if(active===id)setActive("")}

return <main className="min-h-screen bg-[#0b1410] p-4 text-white sm:p-8"><div className="mx-auto max-w-6xl">
<a href="/playground" className="text-emerald-400">? Playground</a>
<div className="mt-7 flex flex-wrap items-center justify-between gap-4"><div><h1 className="text-3xl font-bold">Developer Notes</h1><p className="mt-2 text-slate-400">Your ideas, code snippets and learning notes.</p></div><button onClick={create} className="rounded-xl bg-emerald-500 px-5 py-3 font-bold text-black">+ New note</button></div>
<div className="mt-7 grid gap-5 md:grid-cols-[280px_1fr]">
<aside className="rounded-2xl border border-white/10 bg-[#14221a] p-4"><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search notes..." className="w-full rounded-lg bg-[#0b1410] p-3 outline-none focus:ring-1 focus:ring-emerald-400"/><div className="mt-4 space-y-2">{notes.filter(n=>(n.title+n.body).toLowerCase().includes(search.toLowerCase())).map(n=><div key={n.id} className={`flex items-center gap-2 rounded-lg p-3 ${active===n.id?"bg-emerald-950":"bg-[#0b1711]"}`}><button onClick={()=>setActive(n.id)} className="min-w-0 flex-1 text-left"><p className="truncate font-semibold">{n.title||"Untitled"}</p><p className="mt-1 truncate text-xs text-slate-400">{n.body||"Empty note"}</p></button><button onClick={()=>remove(n.id)} className="text-red-400" aria-label="Delete note">×</button></div>)}{notes.length===0&&<p className="p-3 text-sm text-slate-400">No notes yet. Create your first note.</p>}</div></aside>
<section className="min-h-[450px] rounded-2xl border border-white/10 bg-[#14221a] p-5">{current?<><input value={current.title} onChange={e=>update("title",e.target.value)} placeholder="Note title" className="w-full border-b border-white/10 bg-transparent pb-4 text-2xl font-bold outline-none"/><textarea value={current.body} onChange={e=>update("body",e.target.value)} placeholder="Write your ideas, notes or code snippets here..." className="mt-5 min-h-[350px] w-full resize-y bg-transparent text-sm leading-7 text-slate-200 outline-none"/><p className="mt-3 text-xs text-emerald-400">? Automatically saved on this device</p></>:<div className="flex min-h-[400px] flex-col items-center justify-center text-center"><div className="text-5xl">??</div><h2 className="mt-4 text-xl font-bold">Your developer notebook</h2><p className="mt-2 text-slate-400">Create a note to get started.</p><button onClick={create} className="mt-5 rounded-lg bg-emerald-500 px-5 py-3 font-bold text-black">Create note</button></div>}</section>
</div></div></main>
}
