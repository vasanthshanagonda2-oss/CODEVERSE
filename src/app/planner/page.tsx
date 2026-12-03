/* eslint-disable react-hooks/set-state-in-effect */
"use client";
import {useEffect,useState} from "react";

type Task={id:string;title:string;date:string;done:boolean};
export default function PlannerPage(){
const [tasks,setTasks]=useState<Task[]>([]);
const [title,setTitle]=useState("");
const [date,setDate]=useState(new Date().toISOString().slice(0,10));
const [loaded,setLoaded]=useState(false);
useEffect(()=>{try{setTasks(JSON.parse(localStorage.getItem("codeverse_planner")||"[]"))}catch{}setLoaded(true)},[]);
useEffect(()=>{if(loaded)localStorage.setItem("codeverse_planner",JSON.stringify(tasks))},[tasks,loaded]);
function add(){if(!title.trim())return;setTasks(old=>[{id:crypto.randomUUID(),title:title.trim(),date,done:false},...old]);setTitle("")}
const done=tasks.filter(t=>t.done).length;
const today=new Date().toISOString().slice(0,10);
return <main className="min-h-screen bg-[#0b1410] p-5 text-white sm:p-8"><div className="mx-auto max-w-4xl">
<a href="/playground" className="text-emerald-400">? Playground</a>
<h1 className="mt-8 text-3xl font-bold">Study Planner</h1><p className="mt-2 text-slate-400">Plan your learning. Build your future.</p>
<section className="mt-7 rounded-2xl border border-white/10 bg-[#14221a] p-5">
<h2 className="font-bold">Add a learning goal</h2>
<div className="mt-4 grid gap-3 sm:grid-cols-[1fr_180px_auto]">
<input value={title} onChange={e=>setTitle(e.target.value)} onKeyDown={e=>e.key==="Enter"&&add()} placeholder="e.g. Learn Python functions" className="rounded-lg bg-[#0b1410] p-3 outline-none focus:ring-1 focus:ring-emerald-400"/>
<input type="date" value={date} onChange={e=>setDate(e.target.value)} className="rounded-lg bg-[#0b1410] p-3"/>
<button onClick={add} className="rounded-lg bg-emerald-500 px-5 py-3 font-bold text-black">Add goal</button>
</div>
</section>
<section className="mt-6 rounded-2xl border border-white/10 bg-[#14221a] p-5">
<div className="flex flex-wrap justify-between gap-3"><h2 className="text-xl font-bold">Your learning goals</h2><span className="text-sm text-emerald-300">{done}/{tasks.length} completed</span></div>
<div className="mt-4 h-2 rounded-full bg-black/30"><div className="h-2 rounded-full bg-emerald-400" style={{width:`${tasks.length?done/tasks.length*100:0}%`}}/></div>
<div className="mt-5 space-y-3">{tasks.sort((a,b)=>a.date.localeCompare(b.date)).map(t=><div key={t.id} className="flex items-center gap-3 rounded-xl bg-[#0b1711] p-4"><input type="checkbox" checked={t.done} onChange={()=>setTasks(old=>old.map(x=>x.id===t.id?{...x,done:!x.done}:x))} className="h-5 w-5 accent-emerald-500"/><div className="min-w-0 flex-1"><p className={t.done?"text-slate-500 line-through":"font-medium"}>{t.title}</p><p className={`mt-1 text-xs ${t.date<today&&!t.done?"text-red-400":"text-slate-400"}`}>{t.date===today?"Today":t.date<today?"Overdue":t.date}</p></div><button onClick={()=>setTasks(old=>old.filter(x=>x.id!==t.id))} className="text-red-400">Delete</button></div>)}
{tasks.length===0&&<p className="py-10 text-center text-slate-400">No goals yet. Add your first learning goal!</p>}</div>
</section>
<p className="mt-4 text-center text-xs text-slate-500">Your planner saves automatically on this device.</p>
</div></main>
}
