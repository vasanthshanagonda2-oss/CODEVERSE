"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { BookOpen, CheckCircle2, ChevronLeft, ChevronRight, Lightbulb, Play, RotateCcw, Sparkles, Target } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { getCourse } from "@/data/courses";

type Quiz = number | null;

export default function CoursePage() {
  const params = useParams<{ course: string }>();
  const course = getCourse(params.course);

  if (!course) {
    return (
      <main className="min-h-screen px-5 py-20 text-center">
        <div className="text-5xl">🧭</div>
        <h1 className="mt-4 text-2xl font-black text-slate-900">Course not found</h1>
        <Link href="/learn" className="cv-btn-primary cv-press mt-6 inline-block rounded-xl px-6 py-3 text-sm">Browse all courses</Link>
      </main>
    );
  }
  return <CourseView key={course.id} course={course} />;
}

function CourseView({ course }: { course: NonNullable<ReturnType<typeof getCourse>> }) {
  const storageKey = `codeverse-course-${course.id}`;
  const [current, setCurrent] = useState(0);
  const [completed, setCompleted] = useState<number[]>([]);
  const [picked, setPicked] = useState<Quiz>(null);
  const [taskDone, setTaskDone] = useState(false);
  const [code, setCode] = useState(course.lessons[0].code);
  const [output, setOutput] = useState<string | null>(null);
  const [srcDoc, setSrcDoc] = useState<string | null>(null);
  const [status, setStatus] = useState("");
  const [saving, setSaving] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const topRef = useRef<HTMLDivElement>(null);

  const lesson = course.lessons[current];
  const progress = Math.round((completed.length / course.lessons.length) * 100);
  const correct = picked === lesson.a;
  const chapters = useMemo(() => {
    const map = new Map<string, number[]>();
    course.lessons.forEach((l, i) => map.set(l.ch, [...(map.get(l.ch) || []), i]));
    return Array.from(map.entries());
  }, [course]);

  /* load saved progress: account first, then this device */
  useEffect(() => {
    let active = true;
    (async () => {
      let ids: number[] = [];
      try { ids = (JSON.parse(localStorage.getItem(storageKey) || "[]") as unknown[]).map(Number).filter((n) => !Number.isNaN(n)); } catch {}
      try {
        const supabase = createClient();
        const { data: { user } } = await supabase.auth.getUser();
        if (user) {
          const { data } = await supabase.from("learning_progress").select("completed_lessons").eq("user_id", user.id).eq("course_id", course.id).maybeSingle();
          if (data?.completed_lessons) ids = Array.from(new Set([...ids, ...data.completed_lessons.map(Number)]));
        }
      } catch {}
      if (!active) return;
      ids = ids.filter((n) => n >= 0 && n < course.lessons.length);
      setCompleted(ids);
      const next = course.lessons.findIndex((_, i) => !ids.includes(i));
      const start = next === -1 ? 0 : next;
      setCurrent(start);
      setCode(course.lessons[start].code);
    })();
    return () => { active = false; };
  }, [course, storageKey]);

  /* receive console output from the sandboxed JS runner */
  useEffect(() => {
    const onMsg = (e: MessageEvent) => {
      if (e.data && e.data.cv === "console") setOutput(String(e.data.text));
    };
    window.addEventListener("message", onMsg);
    return () => window.removeEventListener("message", onMsg);
  }, []);

  const select = useCallback((i: number) => {
    setCurrent(i); setPicked(null); setTaskDone(false); setOutput(null); setSrcDoc(null);
    setCode(course.lessons[i].code); setMenuOpen(false);
    topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [course]);

  function run() {
    if (course.run === "js") {
      setOutput("");
      const safe = code.replace(/<\/script/gi, "<\\/script");
      setSrcDoc(`<script>
        const out=[];const fmt=v=>typeof v==='string'?v:(()=>{try{return JSON.stringify(v)}catch(e){return String(v)}})();
        const send=()=>parent.postMessage({cv:'console',text:out.join('\\n')||'(no output)'},'*');
        console.log=(...a)=>{out.push(a.map(fmt).join(' '))};
        try{${safe}\n}catch(e){out.push('Error: '+e.message)}
        send();
      <\/script>`);
    } else if (course.run === "html") {
      setSrcDoc(`<body style="font-family:system-ui,sans-serif;padding:14px;color:#111;background:#fff">${code}</body>`);
      setOutput("");
    } else {
      setOutput(code.trim() === lesson.code.trim() ? lesson.out : "__edited__");
    }
  }

  async function complete() {
    if (saving || !correct || !taskDone || completed.includes(current)) return;

    setSaving(true);
    const updated = Array.from(new Set([...completed, current])).sort((a, b) => a - b);
    setCompleted(updated);

    try { localStorage.setItem(storageKey, JSON.stringify(updated)); } catch {}
    setStatus("Saving…");

    try {
      const supabase = createClient();
      const { data: { user } } = await supabase.auth.getUser();

      if (!user) {
        setStatus("Saved on this device. Log in to save to your account.");
      } else {
        const { error } = await supabase.from("learning_progress").upsert({
          user_id: user.id,
          course_id: course.id,
          completed_lessons: updated.map(String),
          total_lessons: course.lessons.length,
          updated_at: new Date().toISOString(),
        }, { onConflict: "user_id,course_id" });

        setStatus(error
          ? "Saved on this device (account save failed)."
          : "Progress saved to your account ✓");
      }
    } catch {
      setStatus("Saved on this device.");
    }

    setSaving(false);

    if (current < course.lessons.length - 1) {
      window.setTimeout(() => select(current + 1), 650);
    }
  }

  const canComplete = correct && taskDone;
  const finished = completed.length === course.lessons.length;

  return (
    <main className="min-h-screen px-4 py-6 sm:px-6">
      <div ref={topRef} />
      <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-[320px_1fr]">
        {/* Sidebar */}
        <aside className="lg:sticky lg:top-6 lg:h-[calc(100vh-130px)] lg:overflow-y-auto">
          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <Link href="/learn" className="text-xs font-semibold text-slate-500 hover:text-emerald-700">← All courses</Link>
            <div className="mt-4 flex items-center gap-3">
              <div className="grid h-14 w-14 place-items-center rounded-2xl bg-emerald-50 text-3xl">{course.icon}</div>
              <div><h1 className="text-lg font-black leading-tight text-slate-900">{course.name}</h1><p className="text-xs text-slate-500">{course.level} · {course.lessons.length} lessons</p></div>
            </div>
            <div className="mt-5">
              <div className="flex justify-between text-xs font-semibold text-slate-600"><span>Progress</span><span className="text-emerald-700">{progress}%</span></div>
              <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-emerald-100" role="progressbar" aria-valuenow={progress} aria-valuemin={0} aria-valuemax={100}>
                <div className="progress-fill h-full rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 transition-all duration-700" style={{ width: `${progress}%` }} />
              </div>
              <p className="mt-2 text-xs text-slate-500">{completed.length} of {course.lessons.length} lessons complete</p>
            </div>
            <button className="mt-4 w-full rounded-xl border border-slate-200 py-2.5 text-sm font-semibold text-slate-600 lg:hidden" onClick={() => setMenuOpen((v) => !v)}>
              {menuOpen ? "Hide lessons" : "Show all lessons"}
            </button>
            <div className={`${menuOpen ? "block" : "hidden"} mt-4 space-y-5 lg:block`}>
              {chapters.map(([name, ids]) => (
                <div key={name}>
                  <p className="mb-2 text-[11px] font-bold uppercase tracking-widest text-slate-400">{name}</p>
                  <div className="space-y-1.5">
                    {ids.map((id) => (
                      <button key={id} onClick={() => select(id)} className={`flex w-full items-center gap-3 rounded-xl p-2.5 text-left text-sm transition ${current === id ? "bg-emerald-50 font-semibold text-emerald-800" : "text-slate-500 hover:bg-slate-50"}`}>
                        <span className={`grid h-7 w-7 shrink-0 place-items-center rounded-lg text-xs ${completed.includes(id) ? "bg-emerald-500 text-white" : "border border-slate-300"}`}>{completed.includes(id) ? "✓" : id + 1}</span>
                        <span>{course.lessons[id].t}</span>
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </aside>

        {/* Lesson */}
        <section key={current} className="page-enter min-w-0 space-y-5">
          <div className="rounded-3xl bg-gradient-to-br from-emerald-700 to-teal-800 p-6 text-white sm:p-8">
            <p className="text-xs font-bold tracking-[0.25em] text-emerald-100">LESSON {current + 1} OF {course.lessons.length} · {lesson.ch.toUpperCase()}</p>
            <h2 className="mt-3 text-2xl font-black sm:text-4xl">{lesson.t}</h2>
          </div>

          {/* Steps 1-3 explanation */}
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <div className="mb-4 flex items-center gap-2 text-emerald-700"><BookOpen size={18} /><p className="text-xs font-bold uppercase tracking-widest">Learn</p></div>
            <div className="space-y-5">
              {lesson.s.map(([h, t], i) => (
                <div key={h} className="flex gap-4">
                  <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-emerald-50 text-sm font-black text-emerald-700">{i + 1}</span>
                  <div><h3 className="font-bold text-slate-900">{h}</h3><p className="mt-1 leading-7 text-slate-600">{t}</p></div>
                </div>
              ))}
            </div>
          </div>

          {/* Code */}
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-emerald-700"><Play size={18} /><p className="text-xs font-bold uppercase tracking-widest">{course.run === "html" ? "Edit & preview" : "Code"} · {course.lang}</p></div>
              <div className="flex gap-2">
                <button onClick={() => { setCode(lesson.code); setOutput(null); setSrcDoc(null); }} className="flex items-center gap-1.5 rounded-xl border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50"><RotateCcw size={14} />Reset</button>
                <button onClick={run} className="cv-btn-primary cv-press flex items-center gap-1.5 rounded-xl px-5 py-2 text-sm"><Play size={15} />Run</button>
              </div>
            </div>
            <textarea value={code} onChange={(e) => setCode(e.target.value)} spellCheck={false} aria-label="Code editor"
              className="h-64 w-full resize-y rounded-2xl border border-slate-700 bg-[#0b1020] p-4 font-mono text-[13px] leading-6 text-cyan-100 outline-none focus:border-emerald-500" style={{ tabSize: 2 }} />
            {(output !== null || srcDoc) && (
              <div className="mt-4 overflow-hidden rounded-2xl border border-slate-200">
                <p className="bg-slate-100 px-4 py-2 text-xs font-bold uppercase tracking-widest text-slate-500">{course.run === "html" ? "Live preview" : course.run === "sample" ? "Output" : "Output"}</p>
                {course.run === "html" && srcDoc && <iframe title="Preview" sandbox="allow-scripts" srcDoc={srcDoc} className="h-64 w-full bg-white" />}
                {course.run === "js" && <pre className="min-h-16 whitespace-pre-wrap bg-[#0b1020] p-4 font-mono text-sm text-emerald-300">{output || "Running…"}</pre>}
                {course.run === "sample" && (
                  output === "__edited__" ? (
                    <div className="bg-amber-50 p-4 text-sm text-amber-800">
                      You changed the code. {course.lang} runs on your own computer — copy it into your editor or an online compiler to see the result. Expected output of the original example:
                      <pre className="mt-3 whitespace-pre-wrap rounded-xl bg-[#0b1020] p-3 font-mono text-emerald-300">{lesson.out}</pre>
                    </div>
                  ) : <pre className="min-h-16 whitespace-pre-wrap bg-[#0b1020] p-4 font-mono text-sm text-emerald-300">{output}</pre>
                )}
              </div>
            )}
            {course.run === "js" && srcDoc && <iframe title="Runner" sandbox="allow-scripts" srcDoc={srcDoc} className="hidden" />}
          </div>

          {/* Try it yourself */}
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <div className="mb-3 flex items-center gap-2 text-amber-600"><Target size={18} /><p className="text-xs font-bold uppercase tracking-widest">Try it yourself</p></div>
            <p className="leading-7 text-slate-700">{lesson.task}</p>
            <label className="mt-4 flex cursor-pointer items-center gap-3 text-sm font-semibold text-slate-600">
              <input type="checkbox" checked={taskDone} onChange={(e) => setTaskDone(e.target.checked)} className="h-5 w-5 accent-emerald-500" /> I tried the challenge
            </label>
          </div>

          {/* Quiz */}
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <div className="mb-3 flex items-center gap-2 text-violet-600"><Lightbulb size={18} /><p className="text-xs font-bold uppercase tracking-widest">Test your understanding</p></div>
            <h3 className="text-lg font-bold text-slate-900">{lesson.q}</h3>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {lesson.o.map((opt, i) => {
                const chosen = picked === i;
                const state = picked === null ? "border-slate-200 hover:border-emerald-400" : i === lesson.a ? "border-emerald-500 bg-emerald-50 text-emerald-800" : chosen ? "border-red-400 bg-red-50 text-red-700" : "border-slate-200 opacity-60";
                return (
                  <button key={opt} disabled={picked !== null && correct} onClick={() => setPicked(i)} className={`rounded-2xl border p-4 text-left text-sm font-medium text-slate-700 transition ${state}`}>{opt}</button>
                );
              })}
            </div>
            {picked !== null && (
              <p className={`mt-4 text-sm font-semibold ${correct ? "text-emerald-700" : "text-red-600"}`}>
                {correct ? "🎉 Correct! Well done." : "Not quite — pick another answer."}
                {!correct && <button onClick={() => setPicked(null)} className="ml-3 underline">Try again</button>}
              </p>
            )}
          </div>

          {/* Footer actions */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4">
            <button onClick={() => select(Math.max(0, current - 1))} disabled={current === 0} className="flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-600 disabled:opacity-40"><ChevronLeft size={17} />Previous</button>
            <div className="text-center text-xs font-medium text-emerald-700">{status}</div>
            {completed.includes(current) ? (
              <button onClick={() => select(Math.min(course.lessons.length - 1, current + 1))} disabled={current === course.lessons.length - 1} className="cv-btn-primary cv-press flex items-center gap-1 rounded-xl px-5 py-3 text-sm disabled:opacity-40">Next lesson<ChevronRight size={17} /></button>
            ) : (
              <button onClick={complete} disabled={!canComplete || saving} className="cv-btn-primary cv-press flex items-center gap-2 rounded-xl px-5 py-3 text-sm disabled:cursor-not-allowed disabled:opacity-40"><CheckCircle2 size={17} />{saving ? "Saving..." : !correct ? "Answer the quiz to finish" : !taskDone ? "Try the challenge to finish" : "Complete lesson"}</button>
            )}
          </div>

          {finished && (
            <div className="rounded-3xl bg-gradient-to-br from-emerald-700 to-teal-800 p-8 text-center text-white">
              <Sparkles className="mx-auto" size={34} />
              <h3 className="mt-3 text-2xl font-black">Course complete! 🎓</h3>
              <p className="mt-2 text-sm text-emerald-50">You finished {course.name}. Keep going with a project or the next course.</p>
              <div className="mt-5 flex flex-wrap justify-center gap-3">
                <Link href="/projects" className="rounded-xl bg-white px-5 py-3 text-sm font-bold text-emerald-800">Build a project</Link>
                <Link href="/learn" className="rounded-xl border border-white/50 px-5 py-3 text-sm font-bold">More courses</Link>
              </div>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
