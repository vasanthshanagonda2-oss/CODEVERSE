"use client";
import {useState} from "react";

const cards=[
{q:"What is a variable?",a:"A named storage location used to hold a value."},
{q:"What is a function?",a:"A reusable block of code that performs a specific task."},
{q:"What is an array?",a:"A data structure that stores multiple values in an ordered collection."},
{q:"What is a loop?",a:"A programming structure that repeats instructions."},
{q:"What is an API?",a:"An interface that allows different software applications to communicate."},
{q:"What is a database?",a:"An organized collection of data that can be stored, accessed and managed."},
{q:"What is HTML?",a:"HyperText Markup Language, used to structure web pages."},
{q:"What is CSS?",a:"Cascading Style Sheets, used to style web pages."},
{q:"What is debugging?",a:"Finding and fixing errors in a program."},
{q:"What is Git?",a:"A version control system used to track changes in source code."},
{q:"What is object-oriented programming?",a:"A programming approach based on objects containing data and behavior."},
{q:"What is SQL?",a:"Structured Query Language, used to manage and query relational databases."}
];

export default function FlashcardsPage(){
const [deck,setDeck]=useState(cards);
const [index,setIndex]=useState(0);
const [flipped,setFlipped]=useState(false);
const [known,setKnown]=useState<string[]>([]);
const card=deck[index];
function next(remember:boolean){
if(remember&&!known.includes(card.q))setKnown(old=>[...old,card.q]);
setFlipped(false);
setIndex(i=>(i+1)%deck.length);
}
function shuffle(){
setDeck(old=>[...old].sort(()=>Math.random()-.5));
setIndex(0);setFlipped(false);
}
return <main className="min-h-screen bg-[#0b1410] px-4 py-10 text-white"><div className="mx-auto max-w-3xl">
<a href="/playground" className="text-emerald-400">← Playground</a>
<header className="mt-8"><p className="text-sm font-semibold uppercase tracking-widest text-emerald-400">Learn actively</p><h1 className="mt-2 text-4xl font-bold">Coding Flashcards</h1><p className="mt-3 text-slate-400">Test your knowledge one concept at a time.</p></header>
<div className="mt-8 flex justify-between text-sm text-slate-400"><span>Card {index+1} of {deck.length}</span><span>Known: {known.length}</span></div>
<div className="mt-3 h-2 rounded-full bg-white/10"><div className="h-2 rounded-full bg-emerald-400" style={{width:`${(known.length/deck.length)*100}%`}}/></div>
<button onClick={()=>setFlipped(v=>!v)} className="mt-7 flex min-h-[300px] w-full flex-col items-center justify-center rounded-3xl border border-emerald-800/60 bg-gradient-to-br from-[#193a29] to-[#14221a] p-8 text-center transition hover:border-emerald-400">
<span className="text-xs font-bold uppercase tracking-widest text-emerald-300">{flipped?"Answer":"Question"} · Tap to flip</span>
<span className="mt-8 text-2xl font-bold leading-relaxed sm:text-3xl">{flipped?card.a:card.q}</span>
<span className="mt-8 text-sm text-slate-400">{flipped?"Review the concept":"Think before revealing the answer"}</span>
</button>
<div className="mt-6 grid grid-cols-2 gap-3"><button onClick={()=>next(false)} className="rounded-xl border border-white/15 p-4 font-semibold hover:bg-white/5">Review again</button><button onClick={()=>next(true)} className="rounded-xl bg-emerald-500 p-4 font-bold text-black hover:bg-emerald-400">I know this ✓</button></div>
<button onClick={shuffle} className="mt-4 w-full rounded-xl border border-white/10 p-3 text-sm text-slate-300 hover:bg-white/5">🔀 Shuffle cards</button>
</div></main>;
}
