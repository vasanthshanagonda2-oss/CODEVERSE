/* eslint-disable @typescript-eslint/no-unused-vars */
"use client";
import {useState} from "react";

export default function RegexTester(){
 const [pattern,setPattern]=useState("\\b\\w+@\\w+\\.\\w+\\b");
 const [flags,setFlags]=useState("g");
 const [sample,setSample]=useState("Contact us at hello@example.com or support@codeverse.dev");
 const [error,setError]=useState("");
 const matches:{value:string,index:number}[]=[];
 try{
  const re=new RegExp(pattern,flags);
  let m;
  if(re.global||re.sticky){
   while((m=re.exec(sample))!==null){
    matches.push({value:m[0],index:m.index});
    if(m[0]==="")re.lastIndex++;
   }
  }else{
   m=re.exec(sample);
   if(m)matches.push({value:m[0],index:m.index});
  }
 }catch(e){setTimeout(()=>setError(e instanceof Error?e.message:"Invalid expression"),0);}
 const valid=(()=>{try{new RegExp(pattern,flags);return true}catch{return false}})();
 return <main className="min-h-screen bg-[#0b1410] px-4 py-10 text-white sm:px-8"><div className="mx-auto max-w-4xl">
 <a href="/tools" className="text-emerald-400">? Tools Hub</a>
 <p className="mt-10 text-sm font-bold uppercase tracking-widest text-emerald-400">Developer utility</p>
 <h1 className="mt-3 text-4xl font-bold">Regex Tester</h1>
 <p className="mt-3 text-slate-400">Test regular expressions against sample text instantly.</p>
 <section className="mt-8 space-y-5 rounded-2xl border border-white/10 bg-[#14221a] p-6">
 <div><label className="mb-2 block font-semibold">Regular expression</label><div className="flex gap-2"><span className="rounded-lg bg-[#0b1410] p-3 text-emerald-400">/</span><input value={pattern} onChange={e=>setPattern(e.target.value)} className="min-w-0 flex-1 rounded-lg bg-[#0b1410] p-3 font-mono outline-none focus:ring-1 focus:ring-emerald-400"/><span className="rounded-lg bg-[#0b1410] p-3">/</span><input value={flags} onChange={e=>setFlags(e.target.value)} className="w-20 rounded-lg bg-[#0b1410] p-3 font-mono outline-none" aria-label="Regex flags"/></div><p className="mt-2 text-xs text-slate-500">Flags: g = global, i = ignore case, m = multiline</p></div>
 <div><label className="mb-2 block font-semibold">Test text</label><textarea value={sample} onChange={e=>setSample(e.target.value)} rows={5} className="w-full rounded-lg bg-[#0b1410] p-4 font-mono text-sm leading-6 outline-none focus:ring-1 focus:ring-emerald-400"/></div>
 <div className="rounded-xl bg-[#0b1410] p-5"><div className="flex items-center justify-between"><h2 className="font-bold">Results</h2><span className={valid?"text-emerald-400":"text-red-400"}>{valid?"Valid expression":"Invalid expression"}</span></div><p className="mt-2 text-sm text-slate-400">{matches.length} match(es)</p><div className="mt-4 space-y-2">{matches.map((m,i)=><div key={i} className="flex justify-between rounded-lg bg-[#14221a] p-3 font-mono text-sm"><span className="break-all text-emerald-300">{m.value}</span><span className="ml-3 shrink-0 text-slate-500">Index {m.index}</span></div>)}</div>{valid&&matches.length===0&&<p className="mt-3 text-sm text-slate-500">No matches found.</p>}</div>
 </section></div></main>
}
