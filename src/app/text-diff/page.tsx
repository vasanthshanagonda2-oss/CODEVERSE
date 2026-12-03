"use client";
import {useState} from "react";

export default function TextDiff(){
 const [left,L]=useState("Hello Codeverse\nLearn programming\nBuild projects");
 const [right,R]=useState("Hello Codeverse\nLearn coding\nBuild projects\nGet hired");
 const [result,S]=useState<{type:string;text:string}[]>([]);
 const [done,D]=useState(false);

 function compare(){
  const a=left.split("\n"),b=right.split("\n");
  const dp=Array.from({length:a.length+1},()=>Array(b.length+1).fill(0));
  for(let i=a.length-1;i>=0;i--)
   for(let j=b.length-1;j>=0;j--)
    dp[i][j]=a[i]===b[j]?1+dp[i+1][j+1]:Math.max(dp[i+1][j],dp[i][j+1]);
  const out:{type:string;text:string}[]=[];
  let i=0,j=0;
  while(i<a.length&&j<b.length){
   if(a[i]===b[j]){out.push({type:"same",text:a[i]});i++;j++;}
   else if(dp[i+1][j]>=dp[i][j+1]){out.push({type:"removed",text:a[i++]});}
   else{out.push({type:"added",text:b[j++]});}
  }
  while(i<a.length)out.push({type:"removed",text:a[i++]});
  while(j<b.length)out.push({type:"added",text:b[j++]});
  S(out);D(true);
 }
 const added=result.filter(x=>x.type==="added").length;
 const removed=result.filter(x=>x.type==="removed").length;

 return <main className="min-h-screen bg-[#0b1410] px-4 py-10 text-white sm:px-8">
 <div className="mx-auto max-w-6xl">
 <a href="/all-tools" className="text-emerald-400">← All Tools</a>
 <h1 className="mt-8 text-4xl font-bold">Text Diff Checker</h1>
 <p className="mt-3 text-slate-400">Compare text and instantly identify changes.</p>
 <div className="mt-8 grid gap-5 md:grid-cols-2">
 <label className="text-sm font-bold">Original text<textarea value={left} onChange={e=>{L(e.target.value);D(false)}} rows={12} className="mt-2 w-full rounded-xl border border-white/10 bg-[#14221a] p-4 font-mono text-sm outline-none focus:border-emerald-400"/></label>
 <label className="text-sm font-bold">Modified text<textarea value={right} onChange={e=>{R(e.target.value);D(false)}} rows={12} className="mt-2 w-full rounded-xl border border-white/10 bg-[#14221a] p-4 font-mono text-sm outline-none focus:border-emerald-400"/></label>
 </div>
 <button onClick={compare} className="mt-5 rounded-xl bg-emerald-500 px-7 py-3 font-bold text-black">Compare Text</button>
 {done&&<section className="mt-8 rounded-2xl border border-white/10 bg-[#14221a] p-5">
 <div className="mb-5 flex flex-wrap gap-5 text-sm"><span className="text-emerald-400">+ {added} added</span><span className="text-red-400">− {removed} removed</span></div>
 <div className="space-y-1 font-mono text-sm">{result.map((line,i)=><div key={i} className={`break-words rounded px-3 py-2 ${line.type==="added"?"bg-emerald-500/15 text-emerald-300":line.type==="removed"?"bg-red-500/15 text-red-300":"text-slate-300"}`}><span className="mr-3 opacity-70">{line.type==="added"?"+":line.type==="removed"?"−":" "}</span>{line.text||" "}</div>)}</div>
 </section>}
 </div></main>
}
