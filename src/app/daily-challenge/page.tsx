"use client";
import {useState} from "react";

const challenges=[
{title:"Reverse a String",level:"Beginner",description:"Write a function that reverses a string.",example:'Input: "hello"\nOutput: "olleh"',hint:"Try reading the characters from the end to the beginning.",solution:'function reverseString(text) {\n  return text.split("").reverse().join("");\n}'},
{title:"Find the Largest Number",level:"Beginner",description:"Find the largest number in an array.",example:"Input: [4, 9, 2, 7]\nOutput: 9",hint:"Loop through the array and keep track of the largest value.",solution:'function findLargest(numbers) {\n  return Math.max(...numbers);\n}'},
{title:"Count Vowels",level:"Beginner",description:"Count the vowels in a given string.",example:'Input: "codeverse"\nOutput: 4',hint:"Check each character against a, e, i, o and u.",solution:'function countVowels(text) {\n  return (text.match(/[aeiou]/gi) || []).length;\n}'},
{title:"Remove Duplicates",level:"Intermediate",description:"Return an array containing only unique values.",example:"Input: [1, 2, 2, 3, 1]\nOutput: [1, 2, 3]",hint:"A Set stores unique values.",solution:'function uniqueValues(items) {\n  return [...new Set(items)];\n}'},
{title:"Check a Palindrome",level:"Intermediate",description:"Check whether a word reads the same backwards.",example:'Input: "level"\nOutput: true',hint:"Compare the original string with its reversed version.",solution:'function isPalindrome(text) {\n  return text === text.split("").reverse().join("");\n}'}
];

export default function DailyChallenge(){
const [index,setIndex]=useState(()=>new Date().getDate()%challenges.length);
const [hint,setHint]=useState(false);
const [solution,setSolution]=useState(false);
const [done,setDone]=useState(false);
const challenge=challenges[index];
return <main className="min-h-screen bg-[#0b1410] px-4 py-10 text-white sm:px-8"><div className="mx-auto max-w-3xl">
<a href="/tools" className="text-emerald-400">← Tools Hub</a>
<p className="mt-10 text-sm font-bold uppercase tracking-widest text-emerald-400">Build your problem-solving skills</p>
<h1 className="mt-3 text-4xl font-bold">Daily Coding Challenge</h1>
<p className="mt-3 text-slate-400">One challenge at a time. Keep improving every day.</p>
<section className="mt-8 rounded-2xl border border-white/10 bg-[#14221a] p-6 sm:p-8">
<div className="flex flex-wrap items-center justify-between gap-3"><span className="rounded-full bg-emerald-500/15 px-3 py-1 text-sm text-emerald-300">{challenge.level}</span><span className="text-sm text-slate-400">Challenge {index+1} of {challenges.length}</span></div>
<h2 className="mt-6 text-2xl font-bold">{challenge.title}</h2>
<p className="mt-3 leading-7 text-slate-300">{challenge.description}</p>
<pre className="mt-5 overflow-x-auto rounded-xl bg-[#09110d] p-4 text-sm text-emerald-300">{challenge.example}</pre>
<div className="mt-6 flex flex-wrap gap-3"><button onClick={()=>setHint(!hint)} className="rounded-lg border border-emerald-500/40 px-4 py-2 text-emerald-300">💡 {hint?"Hide hint":"Show hint"}</button><button onClick={()=>setSolution(!solution)} className="rounded-lg border border-white/15 px-4 py-2"> {solution?"Hide solution":"Show solution"}</button></div>
{hint&&<p className="mt-4 rounded-lg bg-emerald-950/50 p-4 text-sm text-emerald-200">{challenge.hint}</p>}
{solution&&<pre className="mt-4 overflow-x-auto rounded-lg bg-[#09110d] p-4 text-sm text-slate-200">{challenge.solution}</pre>}
<button onClick={()=>setDone(!done)} className={`mt-6 w-full rounded-xl p-3 font-bold ${done?"bg-emerald-900 text-emerald-200":"bg-emerald-500 text-black"}`}>{done?"✓ Challenge completed":"Mark as completed"}</button>
<button onClick={()=>{setIndex((index+1)%challenges.length);setHint(false);setSolution(false);setDone(false)}} className="mt-3 w-full rounded-xl border border-white/15 p-3 font-semibold hover:border-emerald-400">Next challenge →</button>
</section></div></main>
}
