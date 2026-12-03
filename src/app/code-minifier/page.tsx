"use client";
import {useState} from "react";

export default function CodeMinifier(){
 const [language,setLanguage]=useState("html");
 const [input,setInput]=useState("<div>\n  <h1>Hello Codeverse</h1>\n  <p>Start building!</p>\n</div>");
 const [output,setOutput]=useState("");
 const [error,setError]=useState("");

 function minify(){
  try{
   let result=input;
   if(language==="json"){
    result=JSON.stringify(JSON.parse(input));
   }else if(language==="html"){
    result=input.replace(/<!--[\s\S]*?-->/g,"").replace(/>\s+</g,"><").trim();
   }else if(language==="css"){
    result=input.replace(/\/\*[\s\S]*?\*\//g,"").replace(/\s+/g," ").replace(/\s*([{}:;,>])\s*/g,"$1").replace(/;}/g,"}").trim();
   }else{
    result=input.replace(/\/\*[\s\S]*?\*\//g,"").replace(/^\s*\/\/.*$/gm,"").replace(/\s+/g," ").replace(/\s*([{};,])\s*/g,"$1").trim();
   }
   setOutput(result);setError("");
  }catch(e){setOutput("");setError(e instanceof Error?e.message:"Unable to process code.");}
 }
 async function copy(){
  try{await navigator.clipboard.writeText(output);}catch{setError("Copy failed. Select the output and copy it manually.");}
 }
 return <main className="min-h-screen bg-[#0b1410] px-4 py-10 text-white sm:px-8"><div className="mx-auto max-w-5xl">
 <a href="/tools" className="text-emerald-400">← Tools Hub</a>
 <p className="mt-10 text-sm font-bold uppercase tracking-widest text-emerald-400">Developer utility</p>
 <h1 className="mt-3 text-4xl font-bold">Code Minifier</h1>
 <p className="mt-3 text-slate-400">Remove unnecessary whitespace and comments from your code.</p>
 <select value={language} onChange={e=>{setLanguage(e.target.value);setOutput("");setError("");}} className="mt-7 rounded-lg border border-white/10 bg-[#14221a] p-3">
 <option value="html">HTML</option><option value="css">CSS</option><option value="javascript">JavaScript</option><option value="json">JSON</option>
 </select>
 <div className="mt-5 grid gap-5 md:grid-cols-2">
 <section><h2 className="mb-3 font-bold">Original code</h2><textarea value={input} onChange={e=>setInput(e.target.value)} spellCheck={false} className="min-h-80 w-full rounded-xl border border-white/10 bg-[#14221a] p-4 font-mono text-sm leading-6 outline-none focus:border-emerald-400"/></section>
 <section><div className="mb-3 flex justify-between"><h2 className="font-bold">Minified output</h2><button onClick={copy} disabled={!output} className="text-sm text-emerald-400 disabled:opacity-40">Copy</button></div><pre className="min-h-80 overflow-auto whitespace-pre-wrap break-all rounded-xl border border-white/10 bg-[#14221a] p-4 font-mono text-sm leading-6 text-emerald-300">{output||"Your result will appear here."}</pre></section>
 </div>
 <button onClick={minify} className="mt-5 rounded-xl bg-emerald-500 px-7 py-3 font-bold text-black">Minify Code →</button>
 {error&&<p className="mt-4 text-sm text-red-400">{error}</p>}
 <p className="mt-4 text-xs text-slate-500">Note: This is a lightweight minifier, not a full JavaScript parser. Complex JavaScript should be minified using a production-grade tool.</p>
 </div></main>
}
