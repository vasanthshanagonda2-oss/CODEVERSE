"use client";
import {useState} from "react";

export default function GradientGenerator(){
 const [first,setFirst]=useState("#10b981");
 const [second,setSecond]=useState("#123322");
 const [angle,setAngle]=useState(135);
 const [copied,setCopied]=useState(false);
 const css=`background: linear-gradient(${angle}deg, ${first}, ${second});`;
 async function copy(){
  try{await navigator.clipboard.writeText(css);setCopied(true);setTimeout(()=>setCopied(false),2000);}
  catch{setCopied(false);}
 }
 const presets=[["Emerald","#10b981","#123322"],["Ocean","#38bdf8","#312e81"],["Sunset","#fb7185","#f59e0b"],["Purple","#a78bfa","#4c1d95"],["Forest","#84cc16","#14532d"],["Rose","#f472b6","#7c2d12"]];
 return <main className="min-h-screen bg-[#0b1410] px-4 py-10 text-white sm:px-8"><div className="mx-auto max-w-4xl">
 <a href="/tools" className="text-emerald-400">← Tools Hub</a>
 <p className="mt-10 text-sm font-bold uppercase tracking-widest text-emerald-400">Design utility</p>
 <h1 className="mt-3 text-4xl font-bold">CSS Gradient Generator</h1>
 <p className="mt-3 text-slate-400">Create custom gradients for your websites and projects.</p>
 <section className="mt-8 overflow-hidden rounded-2xl border border-white/10 bg-[#14221a]">
 <div className="h-64 w-full sm:h-80" style={{background:`linear-gradient(${angle}deg, ${first}, ${second})`}}/>
 <div className="space-y-6 p-6">
 <h2 className="font-bold">Customize gradient</h2>
 <div className="grid gap-5 sm:grid-cols-2">
 <label className="text-sm text-slate-300">First color<div className="mt-2 flex items-center gap-3"><input type="color" value={first} onChange={e=>setFirst(e.target.value)} className="h-12 w-16 cursor-pointer rounded"/><span className="font-mono">{first}</span></div></label>
 <label className="text-sm text-slate-300">Second color<div className="mt-2 flex items-center gap-3"><input type="color" value={second} onChange={e=>setSecond(e.target.value)} className="h-12 w-16 cursor-pointer rounded"/><span className="font-mono">{second}</span></div></label>
 </div>
 <label className="block text-sm text-slate-300">Gradient angle: {angle}°<input type="range" min="0" max="360" value={angle} onChange={e=>setAngle(Number(e.target.value))} className="mt-3 w-full accent-emerald-400"/></label>
 <div><h3 className="mb-3 font-semibold">Quick presets</h3><div className="grid grid-cols-2 gap-3 sm:grid-cols-3">{presets.map(([name,a,b])=><button key={name} onClick={()=>{setFirst(a);setSecond(b)}} className="h-16 rounded-xl text-sm font-bold shadow" style={{background:`linear-gradient(135deg,${a},${b})`}}>{name}</button>)}</div></div>
 <div><h3 className="mb-3 font-semibold">CSS code</h3><pre className="overflow-x-auto rounded-xl bg-[#0b1410] p-4 text-sm text-emerald-300">{css}</pre><button onClick={copy} className="mt-3 rounded-lg bg-emerald-500 px-5 py-3 font-bold text-black"> {copied?"✓ Copied!":"Copy CSS"} </button></div>
 </div></section></div></main>
}
