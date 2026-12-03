"use client";
import {useState} from "react";

export default function JsonFormatter(){
 const [input,setInput]=useState('{"name":"Codeverse","language":"JavaScript","learning":true}');
 const [output,setOutput]=useState("");
 const [error,setError]=useState("");
 const [mode,setMode]=useState<"pretty"|"compact">("pretty");
 function format(){
  try{
   const parsed=JSON.parse(input);
   setOutput(JSON.stringify(parsed,null,mode==="pretty"?2:0));
   setError("");
  }catch(e){
   setOutput("");
   setError(e instanceof Error?e.message:"Invalid JSON");
  }
 }
 async function copy(){
  if(!output)return;
  try{await navigator.clipboard.writeText(output);}catch{setError("Clipboard access failed. Select and copy the output manually.");}
 }
 return <main className="min-h-screen bg-[#0b1410] px-4 py-10 text-white sm:px-8"><div className="mx-auto max-w-5xl">
 <a href="/tools" className="text-emerald-400">← Tools Hub</a>
 <p className="mt-10 text-sm font-bold uppercase tracking-widest text-emerald-400">Developer utility</p>
 <h1 className="mt-3 text-4xl font-bold">JSON Formatter</h1>
 <p className="mt-3 text-slate-400">Format, minify and validate JSON instantly in your browser.</p>
 <div className="mt-8 grid gap-5 md:grid-cols-2">
 <section><div className="mb-3 flex items-center justify-between"><h2 className="font-bold">Input JSON</h2><button onClick={()=>{setInput("");setOutput("");setError("");}} className="text-sm text-emerald-400">Clear</button></div>
 <textarea value={input} onChange={e=>setInput(e.target.value)} spellCheck={false} className="min-h-80 w-full rounded-xl border border-white/10 bg-[#14221a] p-4 font-mono text-sm leading-6 outline-none focus:border-emerald-400"/>
 </section>
 <section><div className="mb-3 flex items-center justify-between"><h2 className="font-bold">Output</h2><button onClick={copy} disabled={!output} className="text-sm text-emerald-400 disabled:opacity-40">Copy output</button></div>
 <pre className="min-h-80 overflow-auto whitespace-pre-wrap break-words rounded-xl border border-white/10 bg-[#14221a] p-4 font-mono text-sm leading-6 text-emerald-300">{output||"Your formatted JSON will appear here."}</pre>
 </section></div>
 <div className="mt-5 flex flex-wrap gap-3"><button onClick={()=>setMode("pretty")} className={`rounded-lg px-4 py-3 ${mode==="pretty"?"bg-emerald-500 text-black":"border border-white/15"}`}>Pretty print</button><button onClick={()=>setMode("compact")} className={`rounded-lg px-4 py-3 ${mode==="compact"?"bg-emerald-500 text-black":"border border-white/15"}`}>Minify</button><button onClick={format} className="rounded-lg bg-emerald-500 px-6 py-3 font-bold text-black">Format & Validate →</button></div>
 {error&&<p className="mt-4 rounded-lg border border-red-500/30 bg-red-950/30 p-4 text-sm text-red-300">Invalid JSON: {error}</p>}
 </div></main>
}
