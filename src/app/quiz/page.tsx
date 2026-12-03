"use client";
import {useState} from "react";

const questions=[
{q:"Which keyword creates a variable in Python?",a:["var","let","None of these","define"],c:2,e:"Python variables are created by assigning a value."},
{q:"What does HTML stand for?",a:["HyperText Markup Language","HighText Machine Language","Hyper Transfer Main Link","Home Tool Markup Language"],c:0,e:"HTML means HyperText Markup Language."},
{q:"Which SQL command retrieves data?",a:["INSERT","SELECT","UPDATE","DELETE"],c:1,e:"SELECT retrieves records from a database."},
{q:"Which symbol starts a JavaScript single-line comment?",a:["<!--","//","#","**"],c:1,e:"JavaScript uses // for single-line comments."},
{q:"Which data structure uses key-value pairs in Python?",a:["List","Tuple","Dictionary","Set"],c:2,e:"A Python dictionary stores key-value pairs."}
];

export default function QuizPage(){
const [index,setIndex]=useState(0);
const [answer,setAnswer]=useState<number|null>(null);
const [score,setScore]=useState(0);
const [finished,setFinished]=useState(false);
const q=questions[index];
function choose(n:number){if(answer!==null)return;setAnswer(n);if(n===q.c)setScore(s=>s+1);}
function next(){if(index===questions.length-1)setFinished(true);else{setIndex(i=>i+1);setAnswer(null);}}
function restart(){setIndex(0);setAnswer(null);setScore(0);setFinished(false);}
return <main className="min-h-screen bg-[#0b1410] px-4 py-12 text-white"><div className="mx-auto max-w-2xl">
<a href="/playground" className="text-emerald-400">← Playground</a>
<div className="mt-8 rounded-3xl border border-white/10 bg-[#14221a] p-6 sm:p-10">
<p className="text-sm font-semibold uppercase tracking-widest text-emerald-400">Codeverse practice</p>
<h1 className="mt-3 text-3xl font-bold">Coding Quiz</h1>
{finished?<div className="py-10 text-center"><div className="text-6xl">🏆</div><h2 className="mt-5 text-3xl font-bold">Quiz completed!</h2><p className="mt-3 text-xl text-emerald-300">Your score: {score}/{questions.length}</p><button onClick={restart} className="mt-8 rounded-xl bg-emerald-500 px-6 py-3 font-bold text-black">Try again</button></div>:<>
<div className="mt-7 flex justify-between text-sm text-slate-400"><span>Question {index+1} of {questions.length}</span><span>Score: {score}</span></div>
<div className="mt-3 h-2 rounded-full bg-black/30"><div className="h-2 rounded-full bg-emerald-400" style={{width:`${(index+1)/questions.length*100}%`}}/></div>
<h2 className="mt-8 text-xl font-semibold">{q.q}</h2>
<div className="mt-6 grid gap-3">{q.a.map((option,n)=><button key={n} onClick={()=>choose(n)} className={`rounded-xl border p-4 text-left transition ${answer===null?"border-white/10 hover:border-emerald-400":n===q.c?"border-emerald-400 bg-emerald-950":answer===n?"border-red-400 bg-red-950":"border-white/10 opacity-60"}`}>{String.fromCharCode(65+n)}. {option}</button>)}</div>
{answer!==null&&<div className="mt-5 rounded-xl bg-black/20 p-4"><p className={answer===q.c?"text-emerald-300":"text-red-300"}>{answer===q.c?"Correct!":"Not quite."}</p><p className="mt-1 text-sm text-slate-300">{q.e}</p><button onClick={next} className="mt-4 rounded-xl bg-emerald-500 px-6 py-3 font-bold text-black">{index===questions.length-1?"Finish quiz":"Next question →"}</button></div>}
</>}
</div></div></main>;
}
