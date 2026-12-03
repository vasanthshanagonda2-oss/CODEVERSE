"use client";

import { useState } from "react";

export default function CertificatesPage() {
  const [name, setName] = useState("");
  const [course, setCourse] = useState("Programming Fundamentals");
  const [date, setDate] = useState("");
  const [instructor, setInstructor] = useState("");

  return (
    <main className="min-h-screen bg-[#0b1410] px-4 py-10 text-white sm:px-8">
      <div className="mx-auto max-w-5xl">
        <a href="/tools" className="text-emerald-400">← Learning Hub</a>
        <h1 className="mt-8 text-3xl font-bold sm:text-4xl">Certificate Generator</h1>
        <p className="mt-3 text-slate-400">Create and print your learning achievement certificate.</p>

        <section className="mt-8 grid gap-6 lg:grid-cols-2">
          <div className="space-y-4 rounded-2xl border border-white/10 bg-[#14221a] p-6">
            <label className="block text-sm">Recipient name
              <input value={name} onChange={e => setName(e.target.value)} placeholder="Enter your full name" className="mt-2 w-full rounded-lg border border-white/10 bg-[#0b1410] p-3" />
            </label>
            <label className="block text-sm">Course or achievement
              <input value={course} onChange={e => setCourse(e.target.value)} className="mt-2 w-full rounded-lg border border-white/10 bg-[#0b1410] p-3" />
            </label>
            <label className="block text-sm">Completion date
              <input type="date" value={date} onChange={e => setDate(e.target.value)} className="mt-2 w-full rounded-lg border border-white/10 bg-[#0b1410] p-3" />
            </label>
            <label className="block text-sm">Instructor or organization
              <input value={instructor} onChange={e => setInstructor(e.target.value)} placeholder="Skillora" className="mt-2 w-full rounded-lg border border-white/10 bg-[#0b1410] p-3" />
            </label>
            <button onClick={() => window.print()} disabled={!name.trim() || !course.trim()} className="w-full rounded-lg bg-emerald-500 px-5 py-3 font-bold text-black disabled:opacity-40">Print / Save as PDF</button>
          </div>

          <section id="certificate" className="flex min-h-80 items-center justify-center bg-white p-5 text-center text-slate-900 sm:p-8">
            <div className="w-full border-4 border-double border-emerald-700 p-6 sm:p-8">
              <p className="text-xs font-bold uppercase tracking-[0.3em] text-emerald-700">SKILLORA</p>
              <h2 className="mt-5 text-3xl font-serif font-bold sm:text-4xl">Certificate</h2>
              <p className="mt-2 text-sm uppercase tracking-widest">of Achievement</p>
              <p className="mt-8 text-sm">This certificate is proudly presented to</p>
              <p className="mt-3 break-words border-b border-slate-400 pb-2 text-2xl font-bold sm:text-3xl">{name || "Your Name"}</p>
              <p className="mt-6 text-sm">For successfully completing</p>
              <p className="mt-2 text-xl font-semibold text-emerald-800">{course || "Course Name"}</p>
              <p className="mt-6 text-sm">{date ? new Date(date + "T00:00:00").toLocaleDateString() : "Completion Date"}</p>
              <div className="mt-10 border-t border-slate-400 pt-3">
                <p className="font-semibold">{instructor || "Skillora"}</p>
                <p className="text-xs text-slate-500">Instructor / Organization</p>
              </div>
            </div>
          </section>
        </section>
      </div>

      <style jsx global>{`
        @media print {
          body { background: white !important; }
          body * { visibility: hidden !important; }
          #certificate, #certificate * { visibility: visible !important; }
          #certificate {
            position: absolute !important;
            inset: 0 !important;
            width: 100% !important;
            min-height: 100vh !important;
            print-color-adjust: exact;
            -webkit-print-color-adjust: exact;
          }
          @page { size: landscape; margin: 10mm; }
        }
      `}</style>
    </main>
  );
}
