"use client";
import {useEffect,useState} from "react";

const passages=[
"Programming is the art of solving problems with clear instructions.",
"Practice every day and become a better software developer.",
"JavaScript makes websites interactive and dynamic.",
"Python is a beginner friendly programming language.",
"Great developers write code, test ideas and learn from mistakes."
];

export default function TypingTest(){
 const [index,setIndex]=useState(0);
 const [typed,setTyped]=useState("");
 const [seconds,setSeconds]=useState(0);
 const [started,setStarted]=useState(false);
 const target=passages[index];
 useEffect(()=>{
  if(!started)return;
  const timer=setInterval(()=>setSeconds(s=>s+1),1000);
  return ()=>clearInterval(timer);
 },[started]);
 const correct=typed.split("").filter((c,i)=>c===target[i]).length;
 const accuracy=typed.length?Math.round(correct/typed.length*100):100;
 const wpm=seconds?Math.round((correct/5)/(seconds/60)):0;
 const finished=typed.length>=target.length;
 function reset(next=false){
  if(next)setIndex(i=>(i+1)%passages.length);
  setTyped("");setSeconds(0);setStarted(false);
 }
 return <main className="min-h-screen bg-[#0b1410] px-4 py-12 text-white sm:px-8"><div className="mx-auto max-w-3xl">
 <a href="/tools" className="text-emerald-400">← Tools Hub</a>
 <p className="mt-10 text-sm font-bold uppercase tracking-widest text-emerald-400">Practice and improve</p>
 <h1 className="mt-3 text-4xl font-bold">Typing Speed Test</h1>
 <p className="mt-3 text-slate-400">Improve your typing speed with programming-inspired passages.</p>
 <section className="mt-8 rounded-2xl border border-white/10 bg-[#14221a] p-6 sm:p-8">
 <div className="grid grid-cols-3 gap-3 text-center">
 <div className="rounded-xl bg-[#0b1410] p-4"><p className="text-2xl font-bold text-emerald-300">{wpm}</p><p className="text-xs text-slate-400">WPM</p></div>
 <div className="rounded-xl bg-[#0b1410] p-4"><p className="text-2xl font-bold text-emerald-300">{accuracy}%</p><p className="text-xs text-slate-400">Accuracy</p></div>
 <div className="rounded-xl bg-[#0b1410] p-4"><p className="text-2xl font-bold text-emerald-300">{seconds}s</p><p className="text-xs text-slate-400">Time</p></div>
 </div>
 <div className="mt-7 rounded-xl bg-[#0b1410] p-5 text-lg leading-9 tracking-wide">{target.split("").map((c,i)=><span key={i} className={i<typed.length?(typed[i]===c?"text-emerald-400":"text-red-400"):"text-slate-500"}>{c}</span>)}</div>
 <textarea value={typed} onChange={e=>{if(!started)setStarted(true);setTyped(e.target.value.slice(0,target.length))}} disabled={finished} placeholder="Start typing the passage here..." rows={4} className="mt-5 w-full rounded-xl border border-white/10 bg-[#0b1410] p-4 leading-7 outline-none focus:border-emerald-400 disabled:opacity-60"/>
 {finished&&<p className="mt-4 font-semibold text-emerald-300">✓ Completed! Your speed: {wpm} WPM · Accuracy: {accuracy}%</p>}
 <div className="mt-5 flex flex-wrap gap-3"><button onClick={()=>reset(false)} className="rounded-lg border border-white/15 px-5 py-3">↻ Restart</button><button onClick={()=>reset(true)} className="rounded-lg bg-emerald-500 px-5 py-3 font-bold text-black">Next passage →</button></div>
 </section></div></main>
}
