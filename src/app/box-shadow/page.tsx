"use client";
import {useState} from "react";
export default function BoxShadow(){
 const [x,Sx]=useState(0),[y,Sy]=useState(12),[blur,Sb]=useState(24),[spread,Ss]=useState(0),[opacity,So]=useState(25),[color,Sc]=useState("#000000"),[inset,Si]=useState(false);
 const css=`box-shadow: ${inset?"inset ":""}${x}px ${y}px ${blur}px ${spread}px ${color}${Math.round(opacity*2.55).toString(16).padStart(2,"0")};`;
 const copy=()=>navigator.clipboard.writeText(css);
 return <main className="min-h-screen bg-[#0b1410] px-4 py-10 text-white sm:px-8"><div className="mx-auto max-w-5xl"><a href="/tools" className="text-emerald-400">← Tools Hub</a><h1 className="mt-8 text-4xl font-bold">CSS Box Shadow Generator</h1><p className="mt-3 text-slate-400">Design shadows visually and copy ready-to-use CSS.</p>
 <div className="mt-8 grid gap-6 lg:grid-cols-2"><section className="rounded-2xl border border-white/10 bg-[#14221a] p-6">
 {([["Horizontal",x,Sx,-100,100],["Vertical",y,Sy,-100,100],["Blur",blur,Sb,0,150],["Spread",spread,Ss,-50,100],["Opacity",opacity,So,0,100]] as const).map(([name,value,set,min,max])=><label key={name} className="mb-6 block text-sm">{name}: <b>{value}</b><input className="mt-2 w-full accent-emerald-400" type="range" min={min} max={max} value={value} onChange={e=>(set as (n:number)=>void)(Number(e.target.value))}/></label>)}
 <label className="flex items-center justify-between">Shadow color <input type="color" value={color} onChange={e=>Sc(e.target.value)}/></label><label className="mt-5 flex items-center gap-3"><input type="checkbox" checked={inset} onChange={e=>Si(e.target.checked)}/> Inset shadow</label>
 </section><section className="flex min-h-80 items-center justify-center rounded-2xl border border-white/10 bg-[#e8eee9] p-8"><div className="flex h-40 w-56 items-center justify-center rounded-2xl bg-white text-xl font-bold text-slate-800" style={{boxShadow:`${inset?"inset ":""}${x}px ${y}px ${blur}px ${spread}px ${color}${Math.round(opacity*2.55).toString(16).padStart(2,"0")}`}}>Preview</div></section></div>
 <section className="mt-6 rounded-2xl border border-white/10 bg-[#14221a] p-5"><p className="mb-3 text-sm text-slate-400">Generated CSS</p><code className="block break-all text-emerald-300">{css}</code><button onClick={copy} className="mt-4 rounded-xl bg-emerald-500 px-5 py-3 font-bold text-black">Copy CSS</button></section></div></main>
}
