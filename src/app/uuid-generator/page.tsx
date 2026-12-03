/* eslint-disable @typescript-eslint/no-unused-vars */
"use client";
import {useState} from "react";

function makeUUID(){
 if(crypto.randomUUID)return crypto.randomUUID();
 const bytes=crypto.getRandomValues(new Uint8Array(16));
 bytes[6]=(bytes[6]&15)|64;
 bytes[8]=(bytes[8]&63)|128;
 const h=Array.from(bytes,b=>b.toString(16).padStart(2,"0")).join("");
 return `${h.slice(0,8)}-${h.slice(8,12)}-${h.slice(12,16)}-${h.slice(16,20)}-${h.slice(20)}`;
}

export default function UUIDGenerator(){
 const [ids,setIds]=useState<string[]>([]);
 const [count,setCount]=useState(5);
 const [copied,setCopied]=useState(false);
 function generate(){setIds(Array.from({length:count},makeUUID));setCopied(false);}
 async function copy(text:string){
  try{await navigator.clipboard.writeText(text);setCopied(true);}
  catch{setCopied(false);}
 }
 return <main className="min-h-screen bg-[#0b1410] px-4 py-10 text-white sm:px-8"><div className="mx-auto max-w-4xl">
 <a href="/tools" className="text-emerald-400">? Tools Hub</a>
 <p className="mt-10 text-sm font-bold uppercase tracking-widest text-emerald-400">Developer utility</p>
 <h1 className="mt-3 text-4xl font-bold">UUID Generator</h1>
 <p className="mt-3 text-slate-400">Generate universally unique identifiers for your applications and projects.</p>
 <section className="mt-8 rounded-2xl border border-white/10 bg-[#14221a] p-6">
 <label className="font-semibold">Number of UUIDs</label>
 <input type="number" min="1" max="100" value={count} onChange={e=>setCount(Math.max(1,Math.min(100,Number(e.target.value)||1)))} className="mt-3 block w-full rounded-lg bg-[#0b1410] p-3 sm:w-40"/>
 <button onClick={generate} className="mt-5 rounded-xl bg-emerald-500 px-7 py-3 font-bold text-black">Generate UUIDs ?</button>
 <div className="mt-7 flex flex-wrap items-center justify-between gap-3"><h2 className="font-bold">Generated IDs ({ids.length})</h2><button disabled={!ids.length} onClick={()=>copy(ids.join("\n"))} className="text-sm text-emerald-400 disabled:opacity-40">Copy all</button></div>
 <div className="mt-4 space-y-2">{ids.map((id,i)=><div key={id} className="flex items-center justify-between gap-3 rounded-lg bg-[#0b1410] p-3"><span className="break-all font-mono text-sm text-emerald-300">{id}</span><button onClick={()=>copy(id)} className="shrink-0 text-xs text-slate-400 hover:text-white">Copy</button></div>)}</div>
 {copied&&<p className="mt-4 text-sm text-emerald-400">? Copied to clipboard.</p>}
 </section></div></main>
}
