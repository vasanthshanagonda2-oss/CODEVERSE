"use client";
import {useState} from "react";

const starter=`<!DOCTYPE html>
<html>
<head>
<style>
body { font-family: Arial; padding: 30px; background: #f0fdf4; }
h1 { color: #059669; }
button { padding: 12px 20px; border: 0; border-radius: 8px; background: #059669; color: white; cursor: pointer; }
</style>
</head>
<body>
<h1>Hello, Codeverse!</h1>
<p>Edit this HTML and see your changes instantly.</p>
<button onclick="alert('It works!')">Click me</button>
</body>
</html>`;

export default function HtmlPreview(){
 const [code,setCode]=useState(starter);
 const [key,setKey]=useState(0);
 const [device,setDevice]=useState("100%");
 function download(){
  const blob=new Blob([code],{type:"text/html"});
  const url=URL.createObjectURL(blob);
  const a=document.createElement("a");
  a.href=url;a.download="codeverse-page.html";a.click();
  URL.revokeObjectURL(url);
 }
 return <main className="min-h-screen bg-[#0b1410] px-4 py-10 text-white sm:px-8">
 <div className="mx-auto max-w-7xl">
 <a href="/all-tools" className="text-emerald-400">← All Tools</a>
 <h1 className="mt-8 text-4xl font-bold">HTML Live Preview</h1>
 <p className="mt-3 text-slate-400">Write HTML and instantly preview your webpage.</p>
 <div className="mt-7 flex flex-wrap gap-3">
 <button onClick={()=>setKey(k=>k+1)} className="rounded-lg bg-emerald-500 px-5 py-3 font-bold text-black">↻ Refresh Preview</button>
 <button onClick={download} className="rounded-lg border border-white/20 px-5 py-3">Download HTML</button>
 <button onClick={()=>setCode(starter)} className="rounded-lg border border-white/20 px-5 py-3">Reset Code</button>
 </div>
 <div className="mt-6 grid gap-5 lg:grid-cols-2">
 <section>
 <h2 className="mb-3 font-semibold">HTML Editor</h2>
 <textarea spellCheck={false} value={code} onChange={e=>{setCode(e.target.value);setKey(k=>k+1)}} className="min-h-[520px] w-full rounded-2xl border border-white/10 bg-[#14221a] p-5 font-mono text-sm text-emerald-200 outline-none focus:ring-1 focus:ring-emerald-400"/>
 </section>
 <section>
 <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
 <h2 className="font-semibold">Live Preview</h2>
 <select value={device} onChange={e=>setDevice(e.target.value)} className="rounded-lg bg-[#14221a] p-2 text-sm">
 <option value="100%">Responsive</option><option value="375px">Mobile</option><option value="768px">Tablet</option>
 </select>
 </div>
 <div className="flex min-h-[520px] justify-center overflow-hidden rounded-2xl bg-white p-2">
 <iframe key={key} title="HTML preview" sandbox="allow-scripts" srcDoc={code} style={{width:device,maxWidth:"100%",minHeight:"500px",border:0}}/>
 </div>
 </section>
 </div>
 </div>
 </main>
}
