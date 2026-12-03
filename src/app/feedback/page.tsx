"use client";
import {useState} from "react";

export default function FeedbackPage(){
 const [rating,setRating]=useState(5);
 const [type,setType]=useState("Suggestion");
 const [message,setMessage]=useState("");
 const [sent,setSent]=useState(false);
 function submit(e:React.FormEvent){
  e.preventDefault();
  if(!message.trim())return;
  try{
   const old=JSON.parse(localStorage.getItem("codeverse_feedback")||"[]");
   old.push({rating,type,message:message.trim(),date:new Date().toISOString()});
   localStorage.setItem("codeverse_feedback",JSON.stringify(old));
   setSent(true);setMessage("");
  }catch{alert("Could not save feedback in this browser.");}
 }
 return <main className="min-h-screen bg-[#0b1410] px-4 py-12 text-white sm:px-8"><div className="mx-auto max-w-2xl">
 <a href="/tools" className="text-emerald-400">← Tools Hub</a>
 <p className="mt-10 text-sm font-bold uppercase tracking-widest text-emerald-400">Your voice matters</p>
 <h1 className="mt-3 text-4xl font-bold">Share your feedback</h1>
 <p className="mt-3 text-slate-400">Help us make Codeverse better for everyone.</p>
 <form onSubmit={submit} className="mt-8 space-y-6 rounded-2xl border border-white/10 bg-[#14221a] p-6">
 <div><label className="font-semibold">How is your experience?</label><div className="mt-3 flex gap-2">{[1,2,3,4,5].map(n=><button type="button" key={n} onClick={()=>setRating(n)} className={`rounded-lg px-4 py-3 text-xl ${rating>=n?"bg-emerald-500 text-black":"bg-[#26352c] text-slate-400"}`}>★</button>)}</div></div>
 <div><label className="font-semibold">Feedback type</label><select value={type} onChange={e=>setType(e.target.value)} className="mt-2 w-full rounded-lg border border-white/10 bg-[#0b1410] p-3"><option>Suggestion</option><option>Bug Report</option><option>Feature Request</option><option>General Feedback</option></select></div>
 <div><label className="font-semibold">Your message</label><textarea required value={message} onChange={e=>setMessage(e.target.value)} rows={5} placeholder="Tell us what you think..." className="mt-2 w-full rounded-lg border border-white/10 bg-[#0b1410] p-4 outline-none focus:border-emerald-400"/></div>
 <button className="w-full rounded-xl bg-emerald-500 px-5 py-3 font-bold text-black hover:bg-emerald-400">Submit Feedback →</button>
 {sent&&<p className="text-sm text-emerald-400">✓ Feedback saved in this browser.</p>}
 <p className="text-xs text-slate-500">Feedback is stored locally in this browser; it is not sent to a server.</p>
 </form></div></main>
}
