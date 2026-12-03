"use client";
import {useState} from "react";

function randomColor(){
 return "#"+Math.floor(Math.random()*16777215).toString(16).padStart(6,"0");
}
export default function ColorPalette(){
 const [colors,setColors]=useState(["#10b981","#0f766e","#164e63","#1e293b","#a7f3d0"]);
 const [locked,setLocked]=useState<number[]>([]);
 const [copied,setCopied]=useState("");
 function generate(){
  setColors(old=>old.map((c,i)=>locked.includes(i)?c:randomColor()));
 }
 async function copy(color:string){
  try{await navigator.clipboard.writeText(color);setCopied(color);setTimeout(()=>setCopied(""),1500);}
  catch{setCopied("");}
 }
 return <main className="min-h-screen bg-[#0b1410] px-4 py-10 text-white sm:px-8"><div className="mx-auto max-w-5xl">
 <a href="/tools" className="text-emerald-400">← Tools Hub</a>
 <p className="mt-10 text-sm font-bold uppercase tracking-widest text-emerald-400">Design utility</p>
 <h1 className="mt-3 text-4xl font-bold">Color Palette Generator</h1>
 <p className="mt-3 text-slate-400">Discover color combinations for your next creative project.</p>
 <section className="mt-8 rounded-2xl border border-white/10 bg-[#14221a] p-5 sm:p-7">
 <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">{colors.map((color,i)=><div key={i} className="overflow-hidden rounded-xl bg-[#0b1410]"><div className="h-36 sm:h-52" style={{backgroundColor:color}}/><div className="p-3"><button onClick={()=>copy(color)} className="font-mono text-sm font-bold">{copied===color?"✓ Copied":color}</button><button onClick={()=>setLocked(old=>old.includes(i)?old.filter(x=>x!==i):[...old,i])} className={`mt-2 block text-xs ${locked.includes(i)?"text-emerald-300":"text-slate-400"}`}>{locked.includes(i)?"🔒 Locked":"🔓 Lock color"}</button></div></div>)}</div>
 <button onClick={generate} className="mt-7 w-full rounded-xl bg-emerald-500 px-6 py-4 font-bold text-black hover:bg-emerald-400">↻ Generate New Palette</button>
 <button onClick={()=>copy(colors.join(", "))} className="mt-3 w-full rounded-xl border border-white/15 px-6 py-3 font-semibold hover:border-emerald-400">Copy All Colors</button>
 </section>
 <p className="mt-4 text-xs text-slate-500">Tip: Lock colors you like before generating a new palette.</p>
 </div></main>
}
