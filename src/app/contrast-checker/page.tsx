"use client";
import {useState} from "react";

function luminance(hex:string){
 const rgb=hex.replace("#","").match(/.{2}/g)!.map(v=>parseInt(v,16)/255).map(v=>v<=0.04045?v/12.92:Math.pow((v+0.055)/1.055,2.4));
 return .2126*rgb[0]+.7152*rgb[1]+.0722*rgb[2];
}
export default function ContrastChecker(){
 const [fg,setFg]=useState("#ffffff");
 const [bg,setBg]=useState("#123322");
 const ratio=(()=>{const a=luminance(fg),b=luminance(bg);return (Math.max(a,b)+.05)/(Math.min(a,b)+.05)})();
 const score=ratio>=7?"AAA":ratio>=4.5?"AA":ratio>=3?"AA Large":"Fail";
 return <main className="min-h-screen bg-[#0b1410] px-4 py-10 text-white sm:px-8"><div className="mx-auto max-w-4xl">
 <a href="/tools" className="text-emerald-400">← Tools Hub</a>
 <p className="mt-10 text-sm font-bold uppercase tracking-widest text-emerald-400">Accessibility utility</p>
 <h1 className="mt-3 text-4xl font-bold">Color Contrast Checker</h1>
 <p className="mt-3 text-slate-400">Check whether your text and background colors meet WCAG contrast guidelines.</p>
 <section className="mt-8 rounded-2xl border border-white/10 bg-[#14221a] p-6">
 <div className="grid gap-5 sm:grid-cols-2">
 <label className="font-semibold">Text color<div className="mt-2 flex items-center gap-3"><input type="color" value={fg} onChange={e=>setFg(e.target.value)} className="h-12 w-16"/><span className="font-mono text-sm">{fg}</span></div></label>
 <label className="font-semibold">Background color<div className="mt-2 flex items-center gap-3"><input type="color" value={bg} onChange={e=>setBg(e.target.value)} className="h-12 w-16"/><span className="font-mono text-sm">{bg}</span></div></label>
 </div>
 <div className="mt-7 rounded-xl p-8 text-center" style={{color:fg,backgroundColor:bg}}><p className="text-3xl font-bold">Codeverse</p><p className="mt-3">Readable design creates a better experience.</p></div>
 <div className="mt-6 rounded-xl bg-[#0b1410] p-5 text-center"><p className="text-sm text-slate-400">Contrast ratio</p><p className="mt-2 text-4xl font-bold text-emerald-300">{ratio.toFixed(2)}:1</p><p className="mt-2 text-xl font-bold">{score}</p></div>
 <div className="mt-5 grid gap-3 sm:grid-cols-2">
 {[
 ["Normal text AA",ratio>=4.5],
 ["Normal text AAA",ratio>=7],
 ["Large text AA",ratio>=3],
 ["Large text AAA",ratio>=4.5]
 ].map(([label,pass])=><div key={String(label)} className="flex justify-between rounded-lg bg-[#0b1410] p-4 text-sm"><span>{label}</span><span className={pass?"text-emerald-400":"text-red-400"}>{pass?"✓ Pass":"✕ Fail"}</span></div>)}
 </div>
 </section>
 <p className="mt-4 text-xs text-slate-500">Based on WCAG relative luminance contrast ratios. Large text means at least 18pt regular or 14pt bold.</p>
 </div></main>
}
