"use client";
import {useEffect,useState} from "react";

export default function FocusPage(){
const [seconds,setSeconds]=useState(1500);
const [running,setRunning]=useState(false);
const [mode,setMode]=useState("Focus");
const [sessions,setSessions]=useState(0);

useEffect(()=>{
if(!running)return;
const timer=setInterval(()=>{
setSeconds(s=>{
if(s<=1){
setRunning(false);
if(mode==="Focus"){setSessions(v=>v+1);setMode("Break");return 300;}
setMode("Focus");return 1500;
}
return s-1;
});
},1000);
return()=>clearInterval(timer);
},[running,mode]);

function changeMode(next:string){
setRunning(false);setMode(next);setSeconds(next==="Focus"?1500:300);
}
const time=`${String(Math.floor(seconds/60)).padStart(2,"0")}:${String(seconds%60).padStart(2,"0")}`;
return <main className="min-h-screen bg-[#0b1410] px-4 py-12 text-white"><div className="mx-auto max-w-xl">
<a href="/playground" className="text-emerald-400">← Playground</a>
<div className="mt-10 rounded-3xl border border-white/10 bg-[#14221a] p-8 text-center sm:p-12">
<p className="text-sm font-semibold uppercase tracking-widest text-emerald-400">Stay focused</p>
<h1 className="mt-3 text-3xl font-bold">Developer Focus</h1>
<div className="mt-8 flex justify-center gap-2"><button onClick={()=>changeMode("Focus")} className={`rounded-full px-5 py-2 ${mode==="Focus"?"bg-emerald-500 text-black":"bg-white/10"}`}>Focus</button><button onClick={()=>changeMode("Break")} className={`rounded-full px-5 py-2 ${mode==="Break"?"bg-emerald-500 text-black":"bg-white/10"}`}>Break</button></div>
<div className="my-10 text-7xl font-bold tabular-nums sm:text-8xl">{time}</div>
<p className="text-slate-400">{mode==="Focus"?"Time to learn and build.":"Take a breath. You earned it."}</p>
<div className="mt-9 flex justify-center gap-3"><button onClick={()=>setRunning(v=>!v)} className="rounded-xl bg-emerald-500 px-8 py-4 font-bold text-black">{running?"Pause":"Start"}</button><button onClick={()=>{setRunning(false);setSeconds(mode==="Focus"?1500:300)}} className="rounded-xl border border-white/15 px-6 py-4">Reset</button></div>
<div className="mt-10 rounded-xl bg-black/20 p-4"><p className="text-sm text-slate-400">Completed focus sessions</p><p className="mt-1 text-3xl font-bold text-emerald-400">{sessions}</p></div>
</div></div></main>;
}
