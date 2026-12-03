"use client";

import { useMemo, useState } from "react";

const questions = [
  { topic: "HTML", q: "What is semantic HTML?", a: "Semantic HTML uses elements that describe their meaning, such as header, nav, main, article and footer. It improves accessibility, structure and SEO." },
  { topic: "HTML", q: "What is the difference between div and span?", a: "A div is a block-level container by default. A span is an inline container by default. Neither has semantic meaning by itself." },
  { topic: "HTML", q: "Why is the alt attribute important?", a: "It provides alternative text for images, helping screen-reader users understand image content and providing a fallback when an image cannot load." },
  { topic: "CSS", q: "What is the CSS box model?", a: "Every element is represented by content, padding, border and margin. With box-sizing: border-box, declared width and height include padding and border." },
  { topic: "CSS", q: "What is the difference between Flexbox and Grid?", a: "Flexbox is primarily one-dimensional and arranges items along a row or column. Grid is two-dimensional and controls rows and columns together." },
  { topic: "CSS", q: "What is CSS specificity?", a: "Specificity determines which matching CSS selector wins. Inline styles generally outrank IDs, which outrank classes and attributes, which outrank element selectors." },
  { topic: "JavaScript", q: "What is the difference between let, const and var?", a: "var is function-scoped and can be redeclared. let is block-scoped and can be reassigned. const is block-scoped and cannot be reassigned." },
  { topic: "JavaScript", q: "What is a closure?", a: "A closure is a function bundled with access to variables from its surrounding lexical scope, even after that outer function has finished executing." },
  { topic: "JavaScript", q: "What is the difference between == and ===?", a: "== allows type coercion before comparison. === compares without type coercion and is generally preferred for predictable results." },
  { topic: "JavaScript", q: "What is a Promise?", a: "A Promise represents the eventual result of an asynchronous operation. It can be pending, fulfilled or rejected." },
  { topic: "JavaScript", q: "What is event bubbling?", a: "Event bubbling is when an event triggered on a nested element propagates upward through its ancestor elements." },
  { topic: "React", q: "What are React props?", a: "Props are read-only values passed from a parent component to a child component to configure its behavior or displayed content." },
  { topic: "React", q: "What is state in React?", a: "State is data managed by a component. Updating state causes React to render the component again when necessary." },
  { topic: "React", q: "What does useEffect do?", a: "useEffect synchronizes a component with external systems, such as subscriptions, timers or network requests. Its dependencies determine when the effect reruns." },
  { topic: "React", q: "Why are keys important when rendering lists?", a: "Keys help React identify list items between renders, allowing it to update, insert and remove elements correctly." },
  { topic: "Web", q: "What is the difference between HTTP and HTTPS?", a: "HTTPS uses TLS to encrypt data in transit and authenticate the server. HTTP does not provide that transport encryption." },
  { topic: "Web", q: "What is CORS?", a: "Cross-Origin Resource Sharing is a browser security mechanism that uses HTTP headers to control whether a page can access resources from another origin." },
  { topic: "Web", q: "What is responsive web design?", a: "Responsive design adapts layouts to different screen sizes using flexible layouts, responsive images and CSS media queries." }
];

export default function FrontendInterviewPage() {
  const [query, setQuery] = useState("");
  const [topic, setTopic] = useState("All");
  const [revealed, setRevealed] = useState<number[]>([]);
  const [completed, setCompleted] = useState<number[]>([]);

  const topics = ["All", ...Array.from(new Set(questions.map(x => x.topic)))];
  const filtered = useMemo(() => questions
    .map((item, index) => ({ ...item, index }))
    .filter(item => (topic === "All" || item.topic === topic) &&
      (item.q + " " + item.a).toLowerCase().includes(query.toLowerCase())),
    [query, topic]);

  function toggle(list: number[], setList: (v: number[]) => void, index: number) {
    setList(list.includes(index) ? list.filter(x => x !== index) : [...list, index]);
  }

  return (
    <main className="min-h-screen bg-slate-950 px-5 py-12 text-white">
      <div className="mx-auto max-w-4xl">
        <a href="/all-tools" className="text-sm text-emerald-400">← All Tools</a>
        <h1 className="mt-6 text-3xl font-bold">Frontend Interview Prep</h1>
        <p className="mt-2 text-slate-400">Practice common HTML, CSS, JavaScript, React and web questions.</p>

        <div className="mt-6 rounded-2xl border border-slate-800 bg-slate-900 p-5">
          <div className="flex justify-between text-sm text-slate-400">
            <span>Questions completed</span>
            <span>{completed.length}/{questions.length}</span>
          </div>
          <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-800">
            <div className="h-full rounded-full bg-emerald-500" style={{ width: `${completed.length / questions.length * 100}%` }} />
          </div>
        </div>

        <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search interview questions..." className="mt-6 w-full rounded-xl border border-slate-700 bg-slate-900 p-4" />

        <div className="mt-4 flex flex-wrap gap-2">
          {topics.map(t => (
            <button key={t} onClick={() => setTopic(t)} className={`rounded-full px-4 py-2 text-sm ${topic === t ? "bg-emerald-500 text-slate-950" : "bg-slate-800 text-slate-300"}`}>{t}</button>
          ))}
        </div>

        <div className="mt-7 space-y-4">
          {filtered.map(item => (
            <article key={item.index} className="rounded-2xl border border-slate-800 bg-slate-900 p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs text-emerald-400">{item.topic}</span>
                {completed.includes(item.index) && <span className="text-xs text-emerald-400">Completed ✓</span>}
              </div>
              <h2 className="mt-3 font-semibold">{item.q}</h2>
              {revealed.includes(item.index) && <p className="mt-4 text-sm leading-7 text-slate-300">{item.a}</p>}
              <div className="mt-5 flex flex-wrap gap-3">
                <button onClick={() => toggle(revealed, setRevealed, item.index)} className="rounded-lg bg-slate-800 px-4 py-2 text-sm hover:bg-slate-700">
                  {revealed.includes(item.index) ? "Hide answer" : "Reveal answer"}
                </button>
                <button onClick={() => toggle(completed, setCompleted, item.index)} className="rounded-lg border border-emerald-700 px-4 py-2 text-sm text-emerald-400">
                  {completed.includes(item.index) ? "Undo completion" : "Mark completed"}
                </button>
              </div>
            </article>
          ))}
          {!filtered.length && <p className="py-10 text-center text-slate-400">No matching questions found.</p>}
        </div>
      </div>
    </main>
  );
}
