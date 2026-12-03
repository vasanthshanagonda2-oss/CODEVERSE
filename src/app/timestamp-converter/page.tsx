/* eslint-disable react-hooks/purity, @typescript-eslint/no-unused-vars */
"use client";
import {useState} from "react";

export default function TimestampConverter(){
 const [timestamp,T]=useState(String(Math.floor(Date.now()/1000)));
 const [date,D]=useState(new Date().toISOString().slice(0,16));
 const [error,E]=useState("");

 const converted=(()=>{
  const n=Number(timestamp);
  if(!timestamp.trim()||!Number.isFinite(n))return null;
  const d=new Date(Math.abs(n)<1e12?n*1000:n);
  return Number.isNaN(d.getTime())?null:d;
 })();

 const unix=(()=>{
  const d=new Date(date);
  return Number.isNaN(d.getTime())?null:Math.floor(d.getTime()/1000);
 })();

 return <main className="min-h-screen bg-[#0b1410] px-4 py-10 text-white sm:px-8">
 <div className="mx-auto max-w-4xl">
 <a href="/all-tools" className="text-emerald-400">? All Tools</a>
 <h1 className="mt-8 text-4xl font-bold">Unix Timestamp Converter</h1>
 <p className="mt-3 text-slate-400">Convert Unix timestamps and human-readable dates.</p>

 <section className="mt-8 rounded-2xl border border-white/10 bg-[#14221a] p-6">
 <h2 className="text-xl font-bold">Timestamp ? Date</h2>
 <input value={timestamp} onChange={e=>T(e.target.value)} className="mt-4 w-full rounded-xl bg-[#0b1410] p-4 font-mono outline-none focus:ring-1 focus:ring-emerald-400"/>
 {converted?<div className="mt-4 rounded-xl bg-[#0b1410] p-4"><p className="text-sm text-slate-400">Local date</p><p className="mt-1 break-words text-emerald-300">{converted.toLocaleString()}</p><p className="mt-3 text-sm text-slate-400">UTC</p><p className="mt-1 break-words text-emerald-300">{converted.toUTCString()}</p><button onClick={()=>navigator.clipboard.writeText(converted.toISOString())} className="mt-4 rounded-lg bg-emerald-500 px-4 py-2 font-bold text-black">Copy ISO date</button></div>:<p className="mt-3 text-red-400">Enter a valid timestamp.</p>}
 <p className="mt-3 text-xs text-slate-500">Accepts seconds or milliseconds.</p>
 </section>

 <section className="mt-6 rounded-2xl border border-white/10 bg-[#14221a] p-6">
 <h2 className="text-xl font-bold">Date ? Timestamp</h2>
 <input type="datetime-local" value={date} onChange={e=>D(e.target.value)} className="mt-4 w-full rounded-xl bg-[#0b1410] p-4 text-white"/>
 {unix!==null?<div className="mt-4 rounded-xl bg-[#0b1410] p-4"><p className="text-sm text-slate-400">Unix timestamp (seconds)</p><p className="mt-2 break-all text-2xl font-bold text-emerald-300">{unix}</p><button onClick={()=>navigator.clipboard.writeText(String(unix))} className="mt-4 rounded-lg bg-emerald-500 px-4 py-2 font-bold text-black">Copy timestamp</button></div>:<p className="mt-3 text-red-400">Choose a valid date.</p>}
 </section>
 </div></main>
}
