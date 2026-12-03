"use client";
import {useState} from "react";

function parseCSV(text:string){
 const rows:string[][]=[];
 let row:string[]=[],cell="",quoted=false;
 for(let i=0;i<text.length;i++){
  const c=text[i];
  if(quoted){
   if(c==='"'&&text[i+1]==='"'){cell+='"';i++;}
   else if(c==='"')quoted=false;
   else cell+=c;
  }else if(c==='"')quoted=true;
  else if(c===","){row.push(cell);cell="";}
  else if(c==="\n"){row.push(cell);rows.push(row);row=[];cell="";}
  else if(c!=="\r")cell+=c;
 }
 if(quoted)throw Error("Unclosed quoted field.");
 row.push(cell);
 if(row.some(v=>v!==""))rows.push(row);
 if(rows.length<2)throw Error("CSV needs a header and at least one data row.");
 const headers=rows[0];
 return rows.slice(1).map(r=>Object.fromEntries(headers.map((h,i)=>[h,r[i]??""])));
}
function escapeCSV(v:unknown){
 const s=String(v??"");
 return /[",\r\n]/.test(s)?'"'+s.replace(/"/g,'""')+'"':s;
}
export default function CsvJsonConverter(){
 const [mode,M]=useState("csv-json");
 const [input,I]=useState('name,language\nAlice,Python\nBob,JavaScript');
 const [output,O]=useState("");
 const [error,E]=useState("");
 function convert(){
  try{
   E("");
   if(mode==="csv-json"){
    O(JSON.stringify(parseCSV(input),null,2));
   }else{
    const data=JSON.parse(input);
    if(!Array.isArray(data)||!data.every(v=>v&&typeof v==="object"&&!Array.isArray(v)))throw Error("Enter a JSON array of objects.");
    const keys=[...new Set(data.flatMap(v=>Object.keys(v)))];
    if(!keys.length)throw Error("No object fields found.");
    O([keys.map(escapeCSV).join(","),...data.map(v=>keys.map(k=>escapeCSV(v[k])).join(","))].join("\n"));
   }
  }catch(e){O("");E(e instanceof Error?e.message:"Conversion failed.");}
 }
 return <main className="min-h-screen bg-[#0b1410] px-4 py-10 text-white sm:px-8"><div className="mx-auto max-w-5xl">
 <a href="/all-tools" className="text-emerald-400">← All Tools</a>
 <h1 className="mt-8 text-4xl font-bold">CSV ↔ JSON Converter</h1>
 <p className="mt-3 text-slate-400">Convert structured data between CSV and JSON formats.</p>
 <section className="mt-8 rounded-2xl border border-white/10 bg-[#14221a] p-6">
 <div className="flex flex-wrap gap-3">
 <button onClick={()=>{M("csv-json");O("");E("");}} className={`rounded-lg px-5 py-3 ${mode==="csv-json"?"bg-emerald-500 text-black":"bg-[#0b1410]"}`}>CSV → JSON</button>
 <button onClick={()=>{M("json-csv");O("");E("");}} className={`rounded-lg px-5 py-3 ${mode==="json-csv"?"bg-emerald-500 text-black":"bg-[#0b1410]"}`}>JSON → CSV</button>
 </div>
 <label className="mt-6 block text-sm font-bold">Input<textarea value={input} onChange={e=>I(e.target.value)} rows={9} className="mt-2 w-full rounded-xl bg-[#0b1410] p-4 font-mono text-sm outline-none focus:ring-1 focus:ring-emerald-400"/></label>
 <button onClick={convert} className="mt-4 rounded-lg bg-emerald-500 px-6 py-3 font-bold text-black">Convert Data</button>
 {error&&<p className="mt-4 text-red-400">{error}</p>}
 <label className="mt-6 block text-sm font-bold">Output<textarea readOnly value={output} rows={9} className="mt-2 w-full rounded-xl bg-[#0b1410] p-4 font-mono text-sm text-emerald-300"/></label>
 <div className="mt-4 flex flex-wrap gap-3">
 <button disabled={!output} onClick={()=>navigator.clipboard.writeText(output)} className="rounded-lg bg-emerald-500 px-5 py-3 font-bold text-black disabled:opacity-40">Copy Output</button>
 <button disabled={!output} onClick={()=>{const blob=new Blob([output],{type:mode==="csv-json"?"application/json":"text/csv"});const url=URL.createObjectURL(blob);const a=document.createElement("a");a.href=url;a.download=mode==="csv-json"?"converted.json":"converted.csv";a.click();URL.revokeObjectURL(url);}} className="rounded-lg border border-white/20 px-5 py-3 disabled:opacity-40">Download File</button>
 </div>
 </section></div></main>
}
