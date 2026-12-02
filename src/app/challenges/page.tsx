"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";

const challenges = [
  {
    id: 1,
    title: "Add Two Numbers",
    level: "Beginner",
    points: 10,
    description: "Write a function that accepts two numbers and returns their sum.",
    example: "add(5, 3) → 8",
    starter: "def add(a, b):\n    # Write your code here\n    pass",
    hint: "Use the + operator and return the result.",
    tests: [
      { input: "add(5, 3)", expected: 8 },
      { input: "add(10, 20)", expected: 30 },
      { input: "add(-2, 5)", expected: 3 }
    ]
  },
  {
    id: 2,
    title: "Even or Odd",
    level: "Beginner",
    points: 15,
    description: "Create a function that returns 'Even' if a number is even and 'Odd' otherwise.",
    example: "check_number(4) → Even",
    starter: "def check_number(n):\n    # Write your code here\n    pass",
    hint: "The modulo operator % gives the remainder after division.",
    tests: [
      { input: "check_number(4)", expected: "Even" },
      { input: "check_number(7)", expected: "Odd" },
      { input: "check_number(0)", expected: "Even" }
    ]
  },
  {
    id: 3,
    title: "Find the Largest Number",
    level: "Beginner",
    points: 20,
    description: "Write a function that returns the largest of three numbers.",
    example: "largest(4, 9, 2) → 9",
    starter: "def largest(a, b, c):\n    # Write your code here\n    pass",
    hint: "Compare the three values or use Python's max() function.",
    tests: [
      { input: "largest(4, 9, 2)", expected: 9 },
      { input: "largest(10, 5, 8)", expected: 10 },
      { input: "largest(-1, -5, -3)", expected: -1 }
    ]
  },
  {
    id: 4,
    title: "Reverse a String",
    level: "Intermediate",
    points: 30,
    description: "Return a reversed version of the supplied string.",
    example: "reverse_text('hello') → 'olleh'",
    starter: "def reverse_text(text):\n    # Write your code here\n    pass",
    hint: "Python slicing can reverse a string.",
    tests: [
      { input: "reverse_text('hello')", expected: "olleh" },
      { input: "reverse_text('code')", expected: "edoc" },
      { input: "reverse_text('')", expected: "" }
    ]
  },
  {
    id: 5,
    title: "Sum a List",
    level: "Intermediate",
    points: 35,
    description: "Write a function that returns the sum of all numbers in a list.",
    example: "total([1, 2, 3, 4]) → 10",
    starter: "def total(numbers):\n    # Write your code here\n    pass",
    hint: "You can use a loop or Python's sum() function.",
    tests: [
      { input: "total([1, 2, 3, 4])", expected: 10 },
      { input: "total([10, 20])", expected: 30 },
      { input: "total([])", expected: 0 }
    ]
  },
  {
    id: 6,
    title: "Check for a Palindrome",
    level: "Advanced",
    points: 50,
    description: "Return True when a word reads the same forward and backward.",
    example: "is_palindrome('madam') → True",
    starter: "def is_palindrome(word):\n    # Write your code here\n    pass",
    hint: "Compare the original word with its reversed version.",
    tests: [
      { input: "is_palindrome('madam')", expected: true },
      { input: "is_palindrome('hello')", expected: false },
      { input: "is_palindrome('level')", expected: true }
    ]
  }
];

type ChallengeResult = {
  input: string;
  expected: string;
  actual: string;
  passed: boolean;
};

export default function ChallengesPage() {
  const [selected, setSelected] = useState(0);
  const [code, setCode] = useState(challenges[0].starter);
  const [hintVisible, setHintVisible] = useState(false);
  const [results, setResults] = useState<ChallengeResult[]>([]);
  const [running, setRunning] = useState(false);
  const [completed, setCompleted] = useState<number[]>([]);
  const [progressLoaded, setProgressLoaded] = useState(false);
  const [runtime, setRuntime] = useState<PyodideRuntime | null>(null);
  const [status, setStatus] = useState("Python runtime not loaded");

  useEffect(() => {
    let active = true;

    async function loadProgress() {
      try {
        const supabase = createClient();
        const { data: { user }, error: authError } = await supabase.auth.getUser();

        if (authError || !user) {
          if (active) setStatus("Sign in to sync challenge progress");
          return;
        }

        const { data, error } = await supabase
          .from("learning_progress")
          .select("completed_challenges")
          .eq("user_id", user.id)
          .eq("course_id", "coding-challenges")
          .maybeSingle();

        if (error) {
          if (active) setStatus("Unable to load saved progress: " + error.message);
          return;
        }

        if (active) {
          const saved = Array.isArray(data?.completed_challenges)
            ? data.completed_challenges
            : [];

          const validIds = challenges
            .filter(item => saved.includes(item.id))
            .map(item => item.id);

          setCompleted(validIds);
          setStatus("Challenge progress loaded");
        }
      } catch {
        if (active) setStatus("Unable to load saved progress");
      } finally {
        if (active) setProgressLoaded(true);
      }
    }

    loadProgress();

    return () => {
      active = false;
    };
  }, []);

  async function saveChallengeProgress(updated: number[]) {
    const supabase = createClient();
    const { data: { user }, error: authError } = await supabase.auth.getUser();

    if (authError || !user) {
      setStatus("Sign in to save challenge progress");
      return;
    }

    const earnedPoints = challenges
      .filter(item => updated.includes(item.id))
      .reduce((sum, item) => sum + item.points, 0);

    const { error } = await supabase
      .from("learning_progress")
      .upsert({
        user_id: user.id,
        course_id: "coding-challenges",
        completed_lessons: [],
        total_lessons: challenges.length,
        completed_challenges: updated,
        challenge_points: earnedPoints,
        updated_at: new Date().toISOString(),
      }, {
        onConflict: "user_id,course_id",
      });

    if (error) {
      setStatus("Progress save failed: " + error.message);
      return;
    }

    setStatus("Challenge progress saved successfully");
  }
  const challenge = challenges[selected];

  async function loadPython() {
    if (runtime) return runtime;

    setStatus("Loading Python...");
    if (!window.loadPyodide) {
      await new Promise<void>((resolve, reject) => {
        const script = document.createElement("script");
        script.src = "https://cdn.jsdelivr.net/pyodide/v0.27.7/full/pyodide.js";
        script.onload = () => resolve();
        script.onerror = () => reject(new Error("Could not load Python runtime. Check your internet connection."));
        document.head.appendChild(script);
      });
    }

    const py = await window.loadPyodide!({
      indexURL: "https://cdn.jsdelivr.net/pyodide/v0.27.7/full/"
    });

    setRuntime(py);
    return py;
  }

  async function runTests() {
    setRunning(true);
    setResults([]);

    try {
      const py = await loadPython();
      const safeCode = code.replace(/'''/g, "\\'\\'\\'");

      py.runPython(safeCode);

      const testResults = [];

      for (const test of challenge.tests) {
        try {
          const actual = py.runPython(test.input);
          const expected = test.expected;
          const passed = actual === expected;
          testResults.push({
            input: test.input,
            expected: String(expected),
            actual: String(actual),
            passed
          });
        } catch (error: unknown) {
          testResults.push({
            input: test.input,
            expected: String(test.expected),
            actual: error instanceof Error ? error.message : String(error),
            passed: false
          });
        }
      }

      setResults(testResults);

      if (testResults.length > 0 && testResults.every(result => result.passed)) {
        const updated = Array.from(new Set([...completed, challenge.id]));
        setCompleted(updated);

        if (progressLoaded) {
          await saveChallengeProgress(updated);
        }
      }

      setStatus("Tests finished");
    } catch (error: unknown) {
      setResults([{
        input: "Your code",
        expected: "Valid Python solution",
        actual: error instanceof Error ? error.message : String(error),
        passed: false
      }]);
      setStatus("Execution error");
    } finally {
      setRunning(false);
    }
  }

  function chooseChallenge(index: number) {
    setSelected(index);
    setCode(challenges[index].starter);
    setResults([]);
    setHintVisible(false);
  }

  const points = challenges
    .filter(item => completed.includes(item.id))
    .reduce((sum, item) => sum + item.points, 0);

  return (
    <main className="min-h-screen bg-[#f7f8f4] text-slate-800">
      <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4">
          <Link href="/" className="text-2xl font-black tracking-tight text-emerald-700">
            CODEVERSE<span className="text-slate-400">.</span>
          </Link>
          <Link href="/learn" className="rounded-xl px-4 py-2 text-sm font-semibold hover:bg-emerald-50">
            Learning Centre
          </Link>
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-4 py-8">
        <div className="mb-8 rounded-3xl bg-gradient-to-r from-emerald-800 to-teal-700 p-7 text-white md:p-10">
          <p className="mb-3 text-sm font-bold uppercase tracking-widest text-emerald-200">
            Practice • Improve • Master
          </p>
          <h1 className="text-3xl font-black md:text-4xl">Daily Coding Challenges</h1>
          <p className="mt-3 max-w-2xl text-emerald-50">
            Sharpen your programming skills through practical problems and hands-on Python challenges.
          </p>
          <div className="mt-7 flex flex-wrap gap-6">
            <div><p className="text-3xl font-black">{completed.length}/{challenges.length}</p><p className="text-sm text-emerald-100">Completed</p></div>
            <div><p className="text-3xl font-black">{points}</p><p className="text-sm text-emerald-100">Points earned</p></div>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-[320px_1fr]">
          <aside className="rounded-2xl border border-slate-200 bg-white p-4">
            <h2 className="mb-4 text-lg font-bold">Challenge Library</h2>
            <div className="space-y-2">
              {challenges.map((item, index) => (
                <button
                  key={item.id}
                  onClick={() => chooseChallenge(index)}
                  className={`w-full rounded-xl border p-4 text-left transition ${selected === index ? "border-emerald-500 bg-emerald-50" : "border-slate-100 hover:bg-slate-50"}`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-bold">{item.title}</span>
                    {completed.includes(item.id) && <span className="text-emerald-600">✓</span>}
                  </div>
                  <div className="mt-2 flex justify-between text-xs text-slate-500">
                    <span>{item.level}</span>
                    <span>{item.points} points</span>
                  </div>
                </button>
              ))}
            </div>
          </aside>

          <section className="min-w-0 space-y-5">
            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-800">{challenge.level}</span>
                <span className="text-sm font-semibold text-amber-600">{challenge.points} points</span>
              </div>
              <h2 className="mt-4 text-2xl font-black">{challenge.title}</h2>
              <p className="mt-3 leading-7 text-slate-600">{challenge.description}</p>
              <div className="mt-5 rounded-xl bg-slate-900 p-4 text-sm text-emerald-300">
                <p className="mb-2 text-xs font-bold uppercase text-slate-400">Example</p>
                {challenge.example}
              </div>
              <button
                onClick={() => setHintVisible(!hintVisible)}
                className="mt-5 rounded-lg bg-amber-50 px-4 py-2 text-sm font-bold text-amber-800 hover:bg-amber-100"
              >
                {hintVisible ? "Hide hint" : "Show hint"}
              </button>
              {hintVisible && <p className="mt-3 rounded-xl bg-amber-50 p-4 text-sm text-amber-900">{challenge.hint}</p>}
            </div>

            <div className="overflow-hidden rounded-2xl border border-slate-700 bg-[#111827]">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-700 px-5 py-4">
                <span className="font-bold text-white">Python Code Editor</span>
                <span className="text-xs text-emerald-300">{status}</span>
              </div>
              <textarea
                value={code}
                onChange={event => setCode(event.target.value)}
                spellCheck={false}
                className="min-h-[280px] w-full resize-y bg-[#111827] p-5 font-mono text-sm leading-7 text-emerald-200 outline-none"
                aria-label="Python challenge code editor"
              />
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-700 p-4">
                <button onClick={() => {setCode(challenge.starter); setResults([]);}} className="rounded-lg border border-slate-600 px-4 py-2 text-sm text-slate-300 hover:bg-slate-700">
                  Reset code
                </button>
                <button disabled={running} onClick={runTests} className="rounded-lg bg-emerald-500 px-6 py-3 font-bold text-white hover:bg-emerald-600 disabled:opacity-50">
                  {running ? "Running tests..." : "▶ Run Tests"}
                </button>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <h3 className="text-lg font-bold">Test Results</h3>
              <p className="mt-1 text-sm text-slate-500">Your solution is checked against the challenge test cases.</p>
              {results.length === 0 ? (
                <p className="mt-5 rounded-xl bg-slate-50 p-5 text-sm text-slate-500">Run your code to see the test results here.</p>
              ) : (
                <div className="mt-5 space-y-3">
                  {results.map((result, index) => (
                    <div key={index} className={`rounded-xl border p-4 ${result.passed ? "border-emerald-200 bg-emerald-50" : "border-red-200 bg-red-50"}`}>
                      <div className="flex justify-between gap-3">
                        <span className="font-bold">Test {index + 1}</span>
                        <span className={`text-sm font-bold ${result.passed ? "text-emerald-700" : "text-red-700"}`}>{result.passed ? "PASSED ✓" : "FAILED ✕"}</span>
                      </div>
                      <p className="mt-2 break-all text-sm text-slate-600">Input: {result.input}</p>
                      <p className="break-all text-sm text-slate-600">Expected: {result.expected}</p>
                      <p className="break-all text-sm text-slate-600">Actual: {result.actual}</p>
                    </div>
                  ))}
                  {results.every(result => result.passed) && (
                    <div className="rounded-xl bg-emerald-100 p-5 font-bold text-emerald-900">
                      🎉 Challenge completed! You earned {challenge.points} points.
                    </div>
                  )}
                </div>
              )}
            </div>
          </section>
        </div>

        <p className="mt-8 text-center text-xs text-slate-400">
          CODEVERSE Learning Platform • Challenge progress syncs with your Codeverse account.
        </p>
      </section>
    </main>
  );
}







