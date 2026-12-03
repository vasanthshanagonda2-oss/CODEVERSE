/* eslint-disable react-hooks/set-state-in-effect */
"use client";
import {useEffect,useState} from "react";

type Snippet={id:string;title:string;language:string;code:string};
export default function SnippetsPage(){
const [items,setItems]=useState<Snippet[]>([]);
const [title,setTitle]=useState("");
const [language,setLanguage]=useState("python");
const [code,setCode]=useState("");
const [search,setSearch]=useState("");
const [loaded,setLoaded]=useState(false);
useEffect(()=>{try{setItems(JSON.parse(localStorage.getItem("codeverse_snippets")||"[]"))}catch{}setLoaded(true)},[]);
useEffect(()=>{if(loaded)localStorage.setItem("codeverse_snippets",JSON.stringify(items))},[items,loaded]);
function save(){if(!title.trim()||!code.trim())return;setItems(old=>[{id:crypto.randomUUID(),title,language,code},...old]);setTitle("");setCode("")}
async function copy(value:string){await navigator.clipboard.writeText(value)}
return <main className="min-h-screen bg-[#0b1410] p-5 text-white sm:p-8"><div className="mx-auto max-w-6xl">
<a href="/playground" className="text-emerald-400">? Playground</a>
<h1 className="mt-8 text-3xl font-bold">Code Snippet Library</h1>
<p className="mt-2 text-slate-400">Save and reuse your favourite code.</p>
<div className="mt-7 grid gap-6 lg:grid-cols-2">
<section className="rounded-2xl border border-white/10 bg-[#14221a] p-5">
<h2 className="text-xl font-bold">Add a snippet</h2>
<input value={title} onChange={e=>setTitle(e.target.value)} placeholder="Snippet title" className="mt-5 w-full rounded-lg bg-[#0b1410] p-3 outline-none"/>
<select value={language} onChange={e=>setLanguage(e.target.value)} className="mt-3 w-full rounded-lg bg-[#0b1410] p-3">{["python","javascript","typescript","java","c","cpp","sql","html","css"].map(x=><option key={x}>{x}</option>)}</select>
<textarea value={code} onChange={e=>setCode(e.target.value)} placeholder="Paste your code here..." className="mt-3 min-h-48 w-full rounded-lg bg-[#0b1410] p-3 font-mono text-sm outline-none"/>
<button onClick={save} className="mt-4 w-full rounded-lg bg-emerald-500 p-3 font-bold text-black">Save snippet</button>
</section>
<section className="space-y-4">
<input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search saved snippets..." className="w-full rounded-lg border border-white/10 bg-[#14221a] p-3 outline-none"/>
{items.filter(x=>(x.title+x.language+x.code).toLowerCase().includes(search.toLowerCase())).map(item=><article key={item.id} className="rounded-xl border border-white/10 bg-[#14221a] p-4"><div className="flex items-center justify-between gap-3"><div><h3 className="font-bold">{item.title}</h3><span className="text-xs text-emerald-400">{item.language}</span></div><button onClick={()=>setItems(old=>old.filter(x=>x.id!==item.id))} className="text-red-400">Delete</button></div><pre className="mt-4 max-h-48 overflow-auto whitespace-pre-wrap rounded-lg bg-[#0b1410] p-3 text-xs text-emerald-300">{item.code}</pre><button onClick={()=>copy(item.code)} className="mt-3 rounded-lg border border-white/10 px-4 py-2 text-sm hover:bg-white/5">Copy code</button></article>)}
{items.length===0&&<p className="rounded-xl bg-[#14221a] p-8 text-center text-slate-400">Your saved snippets will appear here.</p>}
</section></div></div></main>
}
