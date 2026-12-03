/* eslint-disable react/no-unescaped-entities */
"use client";
import {useState} from "react";

export default function HashGenerator(){
 const [input,setInput]=useState("Codeverse");
 const [algorithm,setAlgorithm]=useState("SHA-256");
 const [output,setOutput]=useState("");
 const [error,setError]=useState("");
 const [loading,setLoading]=useState(false);

 async function generate(){
  setLoading(true);setError("");setOutput("");
  try{
   const data=new TextEncoder().encode(input);
   const hash=await crypto.subtle.digest(algorithm,data);
   setOutput(Array.from(new Uint8Array(hash)).map(b=>b.toString(16).padStart(2,"0")).join(""));
  }catch{
   setError("Hash generation failed. Use a secure browser context (HTTPS or localhost).");
  }finally{setLoading(false);}
 }
 async function copy(){
  try{await navigator.clipboard.writeText(output);}
  catch{setError("Clipboard unavailable. Copy the hash manually.");}
 }

 return <main className="min-h-screen bg-[#0b1410] px-4 py-10 text-white sm:px-8"><div className="mx-auto max-w-4xl">
 <a href="/tools" className="text-emerald-400">? Tools Hub</a>
 <p className="mt-10 text-sm font-bold uppercase tracking-widest text-emerald-400">Developer utility</p>
 <h1 className="mt-3 text-4xl font-bold">Hash Generator</h1>
 <p className="mt-3 text-slate-400">Generate cryptographic hashes from text using the browser's Web Crypto API.</p>
 <section className="mt-8 rounded-2xl border border-white/10 bg-[#14221a] p-6">
 <label className="font-semibold">Input text</label>
 <textarea value={input} onChange={e=>setInput(e.target.value)} rows={5} className="mt-3 w-full rounded-xl bg-[#0b1410] p-4 font-mono text-sm outline-none focus:ring-1 focus:ring-emerald-400"/>
 <label className="mt-5 block font-semibold">Hash algorithm</label>
 <select value={algorithm} onChange={e=>setAlgorithm(e.target.value)} className="mt-2 w-full rounded-lg bg-[#0b1410] p-3 sm:w-auto">
 <option>SHA-1</option><option>SHA-256</option><option>SHA-384</option><option>SHA-512</option>
 </select>
 <button onClick={generate} disabled={loading} className="mt-5 block w-full rounded-xl bg-emerald-500 p-3 font-bold text-black disabled:opacity-50 sm:w-auto sm:px-7">{loading?"Generating...":"Generate Hash ?"}</button>
 <div className="mt-7 flex items-center justify-between gap-3"><h2 className="font-bold">Generated hash</h2><button onClick={copy} disabled={!output} className="text-sm text-emerald-400 disabled:opacity-40">Copy</button></div>
 <pre className="mt-3 min-h-24 overflow-auto break-all rounded-xl bg-[#0b1410] p-4 font-mono text-sm leading-6 text-emerald-300">{output||"Your hash will appear here."}</pre>
 {error&&<p className="mt-3 text-sm text-red-400">{error}</p>}
 </section>
 <p className="mt-4 text-xs text-slate-500">SHA-1 is considered weak for security purposes. Hashes are one-way digests, not encryption. Never use this tool to store passwords.</p>
 </div></main>
}
