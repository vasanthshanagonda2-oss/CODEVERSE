"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";

const topics = [
  {
    id: "intro",
    title: "Introduction to DSA",
    level: "Beginner",
    time: "20 min",
    icon: "ðŸ§ ",
    description: "Understand data structures, algorithms and problem-solving.",
    content: "DSA means Data Structures and Algorithms. Data structures organise information, while algorithms describe the steps used to solve problems.",
    example: 'numbers = [10, 20, 30]\nprint(numbers[0])',
    output: "10"
  },
  {
    id: "arrays",
    title: "Arrays",
    level: "Beginner",
    time: "30 min",
    icon: "ðŸ“¦",
    description: "Store and access multiple values using indexed collections.",
    content: "An array stores multiple values in an ordered collection. Each element can be accessed using its index. Python uses lists as its built-in dynamic array-like structure.",
    example: 'numbers = [10, 20, 30, 40]\nprint(numbers[2])',
    output: "30"
  },
  {
    id: "strings",
    title: "Strings",
    level: "Beginner",
    time: "25 min",
    icon: "ðŸ”¤",
    description: "Work with text, characters and string operations.",
    content: "A string is a sequence of characters. You can access individual characters, find its length and combine strings.",
    example: 'word = "CODEVERSE"\nprint(len(word))',
    output: "9"
  },
  {
    id: "searching",
    title: "Searching Algorithms",
    level: "Beginner",
    time: "35 min",
    icon: "ðŸ”Ž",
    description: "Learn linear search and binary search.",
    content: "Linear search checks elements one by one. Binary search repeatedly divides a sorted search range in half.",
    example: 'numbers = [4, 8, 12, 16]\ntarget = 12\n\nfor i, number in enumerate(numbers):\n    if number == target:\n        print("Found at index", i)',
    output: "Found at index 2"
  },
  {
    id: "sorting",
    title: "Sorting Algorithms",
    level: "Beginner",
    time: "40 min",
    icon: "â†•ï¸",
    description: "Understand how algorithms arrange data.",
    content: "Sorting arranges values in a particular order. Bubble sort repeatedly compares neighbouring elements. Python also provides the efficient sorted() function.",
    example: 'numbers = [5, 2, 8, 1]\nprint(sorted(numbers))',
    output: "[1, 2, 5, 8]"
  },
  {
    id: "linked",
    title: "Linked Lists",
    level: "Intermediate",
    time: "45 min",
    icon: "ðŸ”—",
    description: "Connect data using nodes and references.",
    content: "A linked list consists of nodes. Each node stores data and a reference to the next node. Unlike arrays, linked-list nodes do not need contiguous memory.",
    example: 'class Node:\n    def __init__(self, data):\n        self.data = data\n        self.next = None\n\nfirst = Node(10)\nsecond = Node(20)\nfirst.next = second\nprint(first.next.data)',
    output: "20"
  },
  {
    id: "stacks",
    title: "Stacks and Queues",
    level: "Intermediate",
    time: "40 min",
    icon: "ðŸ“š",
    description: "Learn LIFO and FIFO data structures.",
    content: "A stack follows Last In, First Out (LIFO). A queue follows First In, First Out (FIFO). Both are useful in scheduling and processing tasks.",
    example: 'stack = []\nstack.append(10)\nstack.append(20)\nprint(stack.pop())',
    output: "20"
  },
  {
    id: "trees",
    title: "Trees and Binary Trees",
    level: "Intermediate",
    time: "50 min",
    icon: "ðŸŒ³",
    description: "Understand hierarchical data structures.",
    content: "A tree organises data hierarchically. A binary tree is a tree in which each node has at most two children.",
    example: 'class Node:\n    def __init__(self, value):\n        self.value = value\n        self.left = None\n        self.right = None\n\nroot = Node(10)\nprint(root.value)',
    output: "10"
  },
  {
    id: "graphs",
    title: "Graphs",
    level: "Advanced",
    time: "55 min",
    icon: "ðŸ•¸ï¸",
    description: "Explore vertices, edges and graph traversal.",
    content: "A graph contains vertices (nodes) connected by edges. Graphs can represent roads, friendships and computer networks.",
    example: 'graph = {\n    "A": ["B", "C"],\n    "B": ["A"],\n    "C": ["A"]\n}\nprint(graph["A"])',
    output: "['B', 'C']"
  },
  {
    id: "recursion",
    title: "Recursion",
    level: "Intermediate",
    time: "35 min",
    icon: "ðŸ”",
    description: "Solve problems by calling a function within itself.",
    content: "Recursion occurs when a function calls itself. Every recursive solution needs a base case to stop the calls.",
    example: 'def factorial(n):\n    if n <= 1:\n        return 1\n    return n * factorial(n - 1)\n\nprint(factorial(5))',
    output: "120"
  }
];

export default function DSAPage() {
  const [completed, setCompleted] = useState<string[]>([]);
  const [selected, setSelected] = useState(topics[0]);
  const [search, setSearch] = useState("");


  const [saveStatus, setSaveStatus] = useState("Loading progress...");
  const [progressLoaded, setProgressLoaded] = useState(false);

  useEffect(() => {
    let active = true;

    async function loadProgress() {
      let localProgress: string[] = [];

      try {
        const saved = localStorage.getItem("codeverse-dsa-progress");
        if (saved) {
          const parsed: unknown = JSON.parse(saved);
          if (Array.isArray(parsed)) {
            localProgress = parsed.filter((id): id is string =>
              typeof id === "string" && topics.some(topic => topic.id === id)
            );
          }
        }
      } catch {
        localProgress = [];
      }

      try {
        const supabase = createClient();
        const { data: { user }, error: authError } = await supabase.auth.getUser();

        if (!active) return;

        if (authError || !user) {
          setCompleted(localProgress);
          setSaveStatus("Sign in to sync progress");
          return;
        }

        const { data, error } = await supabase
          .from("learning_progress")
          .select("completed_lessons")
          .eq("user_id", user.id)
          .eq("course_id", "dsa")
          .maybeSingle();

        if (!active) return;

        if (error) {
          setCompleted(localProgress);
          setSaveStatus("Cloud loading failed: " + error.message);
          return;
        }

        const cloudProgress = Array.isArray(data?.completed_lessons)
          ? data.completed_lessons.filter((id: string) =>
              typeof id === "string" && topics.some(topic => topic.id === id)
            )
          : [];

        setCompleted(data ? cloudProgress : localProgress);
        setSaveStatus(data ? "Progress synced" : "Ready to save your progress");
      } catch {
        if (active) {
          setCompleted(localProgress);
          setSaveStatus("Offline mode: browser progress loaded");
        }
      } finally {
        if (active) setProgressLoaded(true);
      }
    }

    loadProgress();

    return () => {
      active = false;
    };
  }, []);

  async function markComplete() {
    const updated = completed.includes(selected.id)
      ? completed
      : [...completed, selected.id];

    setCompleted(updated);
    localStorage.setItem("codeverse-dsa-progress", JSON.stringify(updated));

    if (!progressLoaded) {
      setSaveStatus("Progress saved on this browser");
      return;
    }

    try {
      const supabase = createClient();
      const { data: { user }, error: authError } = await supabase.auth.getUser();

      if (authError || !user) {
        setSaveStatus("Saved on this browser. Sign in to sync.");
        return;
      }

      const { error } = await supabase
        .from("learning_progress")
        .upsert({
          user_id: user.id,
          course_id: "dsa",
          completed_lessons: updated,
          total_lessons: topics.length,
          updated_at: new Date().toISOString(),
        }, { onConflict: "user_id,course_id" });

      setSaveStatus(error
        ? "Cloud save failed: " + error.message
        : "Progress synced successfully");
    } catch {
      setSaveStatus("Saved on this browser. Cloud sync unavailable.");
    }
  }
  const filtered = topics.filter(topic =>
    topic.title.toLowerCase().includes(search.toLowerCase()) ||
    topic.description.toLowerCase().includes(search.toLowerCase())
  );

  const percentage = Math.round((completed.length / topics.length) * 100);

  return (
    <main className="min-h-screen bg-[#f5f7f2] px-4 py-8 text-slate-800 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <Link href="/" className="text-sm font-bold text-emerald-700 hover:text-emerald-900">
          â† Back to Dashboard
        </Link>

        <section className="mt-7 rounded-3xl bg-emerald-800 p-7 text-white sm:p-10">
          <p className="text-sm font-semibold tracking-widest text-emerald-200">CODEVERSE LEARNING PATH</p>
          <h1 className="mt-3 text-4xl font-black sm:text-5xl">DSA Centre</h1>
          <p className="mt-4 max-w-2xl leading-7 text-emerald-50">
            Learn to think like a programmer. Master data structures, algorithms
            and problem-solving, one step at a time.
          </p>
          <div className="mt-7 grid grid-cols-2 gap-4 sm:grid-cols-3">
            <div className="rounded-2xl bg-white/10 p-4">
              <p className="text-2xl font-black">{topics.length}</p>
              <p className="text-sm text-emerald-100">Learning topics</p>
            </div>
            <div className="rounded-2xl bg-white/10 p-4">
              <p className="text-2xl font-black">{completed.length}</p>
              <p className="text-sm text-emerald-100">Completed</p>
            </div>
            <div className="col-span-2 rounded-2xl bg-white/10 p-4 sm:col-span-1">
              <p className="text-2xl font-black">{percentage}%</p>
              <p className="text-sm text-emerald-100">Your progress</p>
            </div>
          </div>
          <div className="mt-5 h-2 overflow-hidden rounded-full bg-white/20">
            <div className="h-full rounded-full bg-lime-300 transition-all" style={{ width: `${percentage}%` }} />
          </div>
        </section>

        <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_1.1fr]">
          <section>
            <h2 className="text-2xl font-black">Your learning roadmap</h2>
            <p className="mt-2 text-sm text-slate-500">Start with the fundamentals and progress at your own pace.</p>

            <input
              value={search}
              onChange={event => setSearch(event.target.value)}
              placeholder="Search DSA topics..."
              className="mt-5 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-emerald-500"
            />

            <div className="mt-5 space-y-3">
              {filtered.map((topic, index) => (
                <button
                  type="button"
                  key={topic.id}
                  onClick={() => {
                    setSelected(topic);
                  }}
                  className={`w-full rounded-2xl border p-4 text-left transition hover:-translate-y-0.5 hover:shadow-md ${
                    selected.id === topic.id ? "border-emerald-500 bg-emerald-50" : "border-slate-200 bg-white"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-3xl">{topic.icon}</span>
                    <div className="min-w-0 flex-1">
                      <p className="font-bold">{index + 1}. {topic.title}</p>
                      <p className="mt-1 text-xs text-slate-500">{topic.level} Â· {topic.time}</p>
                    </div>
                    <span className="text-xl">{completed.includes(topic.id) ? "âœ…" : "â†’"}</span>
                  </div>
                </button>
              ))}
              {filtered.length === 0 && (
                <p className="rounded-xl bg-white p-5 text-sm text-slate-500">No topics found. Try another search.</p>
              )}
            </div>
          </section>

          <section className="h-fit rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <div className="flex items-center justify-between gap-3">
              <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">{selected.level}</span>
              <span className="text-sm text-slate-400">{selected.time}</span>
            </div>
            <div className="mt-5 text-5xl">{selected.icon}</div>
            <h2 className="mt-4 text-2xl font-black">{selected.title}</h2>
            <p className="mt-3 leading-7 text-slate-600">{selected.description}</p>

            <div className="mt-6 rounded-2xl bg-[#f5f7f2] p-5">
              <h3 className="font-bold">What you will learn</h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">{selected.content}</p>
            </div>

            <div className="mt-6">
              <h3 className="font-bold">Python example</h3>
              <pre className="mt-3 overflow-x-auto rounded-2xl bg-slate-900 p-5 text-sm leading-6 text-emerald-100"><code>{selected.example}</code></pre>
              <div className="mt-3 rounded-xl bg-emerald-50 p-4">
                <p className="text-xs font-bold uppercase tracking-wider text-emerald-700">Expected output</p>
                <pre className="mt-2 whitespace-pre-wrap text-sm text-slate-700">{selected.output}</pre>
              </div>
            </div>

            <button
              onClick={markComplete}
              className="mt-6 w-full rounded-xl bg-emerald-700 px-5 py-3 font-bold text-white transition hover:bg-emerald-800"
            >
              {completed.includes(selected.id) ? "âœ“ Lesson completed" : "Mark lesson as complete"}
            </button>
            <p className="mt-3 text-center text-xs text-slate-400">
              {saveStatus}
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
