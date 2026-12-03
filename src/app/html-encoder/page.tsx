"use client";
import {useState} from "react";
export default function HtmlEncoder(){
 const [input,I]=useState("");
 const [output,O]=useState("");
 const [mode,M]=useState("encode");
 const [error,E]=useState("");
 function convert(){
  try{
   E("");
   if(mode==="encode"){
    const el=document.createElement("textarea");
    el.textContent=input;
    O(el.innerHTML.replace(/'/g,"&#39;"));
   }else{
    const el=document.createElement("textarea");
    el.innerHTML=input;
    O(el.value);
   }
  }catch{E("Unable to convert this input.");O("");}
 }
 return <main className="min-h-screen bg-[#0b1410] px-4 py-10 text-white sm:px-8"><div className="mx-auto max-w-4xl">
 <a href="/all-tools" className="text-emerald-400">← All Tools</a>
 <h1 className="mt-8 text-4xl font-bold">HTML Entity Encoder</h1>
 <p className="mt-3 text-slate-400">Convert special HTML characters into entities and decode them back.</p>
 <section className="mt-8 rounded-2xl border border-white/10 bg-[#14221a] p-6">
 <div className="flex flex-wrap gap-3">
 <button onClick={()=>{M("encode");O("");E("");}} className={`rounded-lg px-5 py-3 font-semibold ${mode==="encode"?"bg-emerald-500 text-black":"bg-[#0b1410]"}`}>Encode</button>
 <button onClick={()=>{M("decode");O("");E("");}} className={`rounded-lg px-5 py-3 font-semibold ${mode==="decode"?"bg-emerald-500 text-black":"bg-[#0b1410]"}`}>Decode</button>
 </div>
 <label className="mt-6 block text-sm font-semibold">Input<textarea value={input} onChange={e=>I(e.target.value)} rows={7} placeholder="Enter HTML or text..." className="mt-2 w-full rounded-xl border border-white/10 bg-[#0b1410] p-4 font-mono text-sm outline-none focus:border-emerald-400"/></label>
 <button onClick={convert} className="mt-4 rounded-lg bg-emerald-500 px-6 py-3 font-bold text-black">Convert</button>
 {error&&<p className="mt-4 text-red-400">{error}</p>}
 <label className="mt-6 block text-sm font-semibold">Result<textarea readOnly value={output} rows={7} className="mt-2 w-full rounded-xl border border-white/10 bg-[#0b1410] p-4 font-mono text-sm text-emerald-300"/></label>
 <div className="mt-4 flex flex-wrap gap-3">
 <button disabled={!output} onClick={()=>navigator.clipboard.writeText(output)} className="rounded-lg bg-emerald-500 px-5 py-3 font-bold text-black disabled:opacity-40">Copy result</button>
 <button onClick={()=>{I("");O("");E("");}} className="rounded-lg border border-white/20 px-5 py-3">Clear</button>
 </div>
 </section></div></main>
}
