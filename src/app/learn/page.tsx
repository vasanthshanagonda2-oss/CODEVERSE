"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { COURSES } from "@/data/courses";
import { useRouter } from "next/navigation";

const courses = [
  { name: "Python Programming", category: "Programming", level: "Beginner", icon: "🐍", description: "Start from zero and learn Python through practical examples.", lessons: 5, duration: "2 weeks", color: "bg-emerald-50" },
  { name: "JavaScript", category: "Web Development", level: "Beginner", icon: "⚡", description: "Learn the language that powers interactive websites.", lessons: 0, duration: "4 weeks", color: "bg-amber-50" },
  { name: "HTML & CSS", category: "Web Development", level: "Beginner", icon: "🎨", description: "Design and build beautiful responsive websites.", lessons: 0, duration: "3 weeks", color: "bg-sky-50" },
  { name: "C Programming", category: "Programming", level: "Beginner", icon: "💻", description: "Understand programming fundamentals and logic.", lessons: 0, duration: "4 weeks", color: "bg-blue-50" },
  { name: "C++ Programming", category: "Programming", level: "Intermediate", icon: "⚙️", description: "Explore object-oriented programming and algorithms.", lessons: 0, duration: "5 weeks", color: "bg-indigo-50" },
  { name: "Java Programming", category: "Programming", level: "Beginner", icon: "☕", description: "Build a strong foundation in Java development.", lessons: 0, duration: "5 weeks", color: "bg-orange-50" },
  { name: "SQL & Databases", category: "Databases", level: "Beginner", icon: "🗄️", description: "Learn to store, retrieve and manage information.", lessons: 10, duration: "4 weeks", color: "bg-violet-50" },
  { name: "Data Structures", category: "Computer Science", level: "Advanced", icon: "🧩", description: "Master essential data structures and algorithms.", lessons: 10, duration: "4 weeks", color: "bg-pink-50" },
  { name: "React Development", category: "Web Development", level: "Intermediate", icon: "⚛️", description: "Build modern interactive applications.", lessons: 0, duration: "5 weeks", color: "bg-cyan-50" },
  { name: "Git & GitHub", category: "Tools", level: "Beginner", icon: "🌿", description: "Learn version control and collaborative development.", lessons: 0, duration: "3 weeks", color: "bg-lime-50" },
  { name: "TypeScript", category: "Web Development", level: "Intermediate", icon: "🔷", description: "Write safer and more maintainable JavaScript.", lessons: 0, duration: "3 weeks", color: "bg-blue-50" },
  { name: "Machine Learning", category: "Artificial Intelligence", level: "Advanced", icon: "🤖", description: "Discover machine learning concepts and applications.", lessons: 0, duration: "6 weeks", color: "bg-purple-50" },
];

const ROUTES: Record<string, string> = {
  "Python Programming": "/learn/python",
  "SQL & Databases": "/learn/sql",
  "Data Structures": "/dsa",
  "JavaScript": "/learn/javascript",
  "HTML & CSS": "/learn/html-css",
  "C Programming": "/learn/c",
  "C++ Programming": "/learn/cpp",
  "Java Programming": "/learn/java",
  "React Development": "/learn/react",
  "Git & GitHub": "/learn/git",
  "TypeScript": "/learn/typescript",
  "Machine Learning": "/learn/machine-learning",
};
// Keep the catalogue honest: lesson totals come from the actual course content,
// not the aspirational totals shown in early mock-ups.
for (const item of courses) {
  const live = COURSES.find((course) => course.name === item.name);
  if (live) {
    item.lessons = live.lessons.length;
    item.duration = live.duration;
  }
}

const categories = ["All", "Programming", "Web Development", "Computer Science", "Databases", "Tools", "Artificial Intelligence"];

export default function LearnPage() {
  const router = useRouter();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [level, setLevel] = useState("All");

  const filtered = useMemo(() => courses.filter(course =>
    (category === "All" || course.category === category) &&
    (level === "All" || course.level === level) &&
    (course.name.toLowerCase().includes(search.toLowerCase()) ||
     course.description.toLowerCase().includes(search.toLowerCase()))
  ), [search, category, level]);

  return (
    <main className="min-h-screen bg-[#f7f8f5] text-slate-800">
      <header className="flex items-center justify-between border-b border-slate-200 bg-white px-5 py-5 md:px-10">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-600 font-bold text-white">C</div>
          <span className="text-xl font-extrabold">CODEVERSE</span>
        </Link>
        <Link href="/" className="text-sm font-semibold text-slate-500 hover:text-emerald-700">← Dashboard</Link>
      </header>

      <div className="mx-auto max-w-7xl px-5 py-10 md:px-10">
        <section className="rounded-[28px] bg-gradient-to-br from-[#145b48] to-[#299473] p-8 text-white md:p-12">
          <p className="text-xs font-bold tracking-[3px] text-emerald-100">YOUR LEARNING JOURNEY</p>
          <h1 className="mt-5 text-3xl font-extrabold md:text-5xl">Explore. Learn. Become.</h1>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-emerald-50 md:text-base">
            Discover programming languages, strengthen your fundamentals and develop skills that prepare you for real-world software development.
          </p>
          <div className="mt-8 flex flex-wrap gap-6 text-sm">
            <span>📚 12 learning paths</span>
            <span>🎯 Beginner to advanced</span>
            <span>🌱 Learn at your pace</span>
          </div>
        </section>

        <section className="mt-10">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-emerald-700">Knowledge starts here</p>
              <h2 className="mt-2 text-2xl font-extrabold md:text-3xl">Learning paths</h2>
              <p className="mt-2 text-sm text-slate-500">Choose a subject and begin your journey. Each path includes lessons, examples, practice and knowledge checks.</p>
            </div>
            <span className="text-sm text-slate-400">{filtered.length} courses found</span>
          </div>

          <div className="mt-7">
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search programming languages, courses..."
              className="w-full rounded-2xl border border-slate-200 bg-white px-5 py-4 text-sm outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-50"
            />
          </div>

          <div className="mt-5 flex flex-wrap gap-2">
            {categories.map(item => (
              <button key={item} onClick={() => setCategory(item)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition ${category === item ? "bg-emerald-700 text-white" : "border border-slate-200 bg-white text-slate-500 hover:border-emerald-300"}`}>
                {item}
              </button>
            ))}
          </div>

          <div className="mt-5 flex items-center gap-3">
            <span className="text-sm font-semibold text-slate-500">Difficulty:</span>
            {["All", "Beginner", "Intermediate", "Advanced"].map(item => (
              <button key={item} onClick={() => setLevel(item)}
                className={`rounded-lg px-3 py-2 text-xs font-semibold ${level === item ? "bg-emerald-100 text-emerald-800" : "bg-white text-slate-500"}`}>
                {item}
              </button>
            ))}
          </div>
        </section>

        <section className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map(course => (
            <article key={course.name} className="group rounded-2xl border border-slate-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
              <div className={`flex h-14 w-14 items-center justify-center rounded-2xl text-3xl ${course.color}`}>{course.icon}</div>
              <div className="mt-5 flex items-center justify-between gap-2">
                <h3 className="font-bold">{course.name}</h3>
                <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-bold text-emerald-700">{course.level}</span>
              </div>
              <p className="mt-3 min-h-12 text-sm leading-6 text-slate-500">{course.description}</p>
              <div className="mt-5 flex gap-4 border-t border-slate-100 pt-4 text-xs text-slate-400">
                <span>📖 {course.lessons} lessons</span>
                <span>◷ {course.duration}</span>
              </div>
              <button onClick={() => router.push(ROUTES[course.name] || "/learn")}
                className="mt-5 w-full rounded-xl bg-emerald-50 py-3 text-sm font-bold text-emerald-800 transition group-hover:bg-emerald-700 group-hover:text-white">
                Explore course →
              </button>
            </article>
          ))}
        </section>

        {filtered.length === 0 && (
          <div className="py-20 text-center">
            <div className="text-4xl">🔎</div>
            <h3 className="mt-4 text-lg font-bold">No courses found</h3>
            <p className="mt-2 text-sm text-slate-500">Try another search or category.</p>
            <button onClick={() => {setSearch(""); setCategory("All"); setLevel("All");}}
              className="mt-5 font-semibold text-emerald-700">Clear filters</button>
          </div>
        )}
      </div>
    </main>
  );
}




