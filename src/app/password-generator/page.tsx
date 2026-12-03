/* eslint-disable react/no-unescaped-entities */
"use client";
import {useState} from "react";

export default function PasswordGenerator(){
 const [length,L]=useState(16);
 const [upper,U]=useState(true);
 const [lower,D]=useState(true);
 const [numbers,N]=useState(true);
 const [symbols,S]=useState(true);
 const [password,P]=useState("");

 function generate(){
  let chars="";
  if(upper)chars+="ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  if(lower)chars+="abcdefghijklmnopqrstuvwxyz";
  if(numbers)chars+="0123456789";
  if(symbols)chars+="!@#$%^&*()-_=+";
  if(!chars)return;
  const bytes=new Uint32Array(length);
  crypto.getRandomValues(bytes);
  P(Array.from(bytes,v=>chars[v%chars.length]).join(""));
 }
 return <main className="min-h-screen bg-[#0b1410] px-4 py-10 text-white sm:px-8">
 <div className="mx-auto max-w-3xl">
 <a href="/all-tools" className="text-emerald-400">? All Tools</a>
 <h1 className="mt-8 text-4xl font-bold">Secure Password Generator</h1>
 <p className="mt-3 text-slate-400">Generate random passwords directly in your browser.</p>
 <section className="mt-8 rounded-2xl border border-white/10 bg-[#14221a] p-6">
 <label className="block text-sm font-semibold">Password length: {length}
 <input type="range" min="8" max="64" value={length} onChange={e=>L(+e.target.value)} className="mt-3 w-full accent-emerald-400"/>
 </label>
 <div className="mt-6 space-y-4">
 {[[upper,U,"Uppercase letters"],[lower,D,"Lowercase letters"],[numbers,N,"Numbers"],[symbols,S,"Symbols"]].map(([v,set,label])=><label key={String(label)} className="flex items-center gap-3 text-sm"><input type="checkbox" checked={v as boolean} onChange={e=>(set as (v:boolean)=>void)(e.target.checked)} className="accent-emerald-400"/>{label as string}</label>)}
 </div>
 <button onClick={generate} className="mt-7 w-full rounded-xl bg-emerald-500 p-4 font-bold text-black">Generate Password</button>
 {password&&<div className="mt-6 rounded-xl bg-[#0b1410] p-4"><p className="text-xs text-slate-400">Generated password</p><p className="mt-3 break-all font-mono text-lg text-emerald-300">{password}</p><button onClick={()=>navigator.clipboard.writeText(password)} className="mt-4 rounded-lg border border-emerald-400 px-4 py-2 text-emerald-300">Copy Password</button></div>}
 <p className="mt-5 text-xs text-slate-500">Passwords are generated locally using your browser's cryptographic random number generator. They are not uploaded.</p>
 </section></div></main>
}
