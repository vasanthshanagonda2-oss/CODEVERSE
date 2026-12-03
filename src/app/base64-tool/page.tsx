"use client";
import {useState} from "react";

export default function Base64Tool(){
 const [input,setInput]=useState("Welcome to Codeverse!");
 const [output,setOutput]=useState("");
 const [error,setError]=useState("");
 const [mode,setMode]=useState<"encode"|"decode">("encode");

 function convert(){
  try{
   if(mode==="encode"){
    const bytes=new TextEncoder().encode(input);
    let binary="";
    bytes.forEach(b=>binary+=String.fromCharCode(b));
    setOutput(btoa(binary));
   }else{
    const binary=atob(input.trim());
    const bytes=Uint8Array.from(binary,c=>c.charCodeAt(0));
    setOutput(new TextDecoder("utf-8",{fatal:true}).decode(bytes));
   }
   setError("");
  }catch{
   setOutput("");
   setError("Invalid input. Please check the text and try again.");
  }
 }
 async function copy(){
  try{await navigator.clipboard.writeText(output);}catch{setError("Clipboard unavailable. Copy the output manually.");}
 }
 return <main className="min-h-screen bg-[#0b1410] px-4 py-10 text-white sm:px-8"><div className="mx-auto max-w-4xl">
 <a href="/tools" className="text-emerald-400">← Tools Hub</a>
 <p className="mt-10 text-sm font-bold uppercase tracking-widest text-emerald-400">Developer utility</p>
 <h1 className="mt-3 text-4xl font-bold">Base64 Converter</h1>
 <p className="mt-3 text-slate-400">Encode text into Base64 or decode Base64 back into text.</p>
 <div className="mt-8 flex gap-3"><button onClick={()=>{setMode("encode");setOutput("");setError("");}} className={`rounded-lg px-5 py-3 font-semibold ${mode==="encode"?"bg-emerald-500 text-black":"border border-white/15"}`}>Encode</button><button onClick={()=>{setMode("decode");setOutput("");setError("");}} className={`rounded-lg px-5 py-3 font-semibold ${mode==="decode"?"bg-emerald-500 text-black":"border border-white/15"}`}>Decode</button></div>
 <section className="mt-5 rounded-2xl border border-white/10 bg-[#14221a] p-5 sm:p-7">
 <label className="font-semibold">{mode==="encode"?"Text to encode":"Base64 to decode"}</label>
 <textarea value={input} onChange={e=>setInput(e.target.value)} rows={7} className="mt-3 w-full rounded-xl bg-[#0b1410] p-4 font-mono text-sm leading-6 outline-none focus:ring-1 focus:ring-emerald-400"/>
 <button onClick={convert} className="mt-4 rounded-lg bg-emerald-500 px-6 py-3 font-bold text-black">{mode==="encode"?"Encode text →":"Decode text →"}</button>
 {error&&<p className="mt-4 text-sm text-red-400">{error}</p>}
 <div className="mt-6 flex items-center justify-between"><label className="font-semibold">Result</label><button onClick={copy} disabled={!output} className="text-sm text-emerald-400 disabled:opacity-40">Copy result</button></div>
 <pre className="mt-3 min-h-28 overflow-auto whitespace-pre-wrap break-all rounded-xl bg-[#0b1410] p-4 font-mono text-sm leading-6 text-emerald-300">{output||"Your result will appear here."}</pre>
 </section>
 <p className="mt-4 text-xs text-slate-500">Base64 is an encoding format, not encryption. Do not use it to protect passwords or secrets.</p>
 </div></main>
}
