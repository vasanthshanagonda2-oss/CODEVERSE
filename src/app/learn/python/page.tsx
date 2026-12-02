"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Editor from "@monaco-editor/react";

import { createClient } from "@/lib/supabase/client";


const lessons = [
  {
    title: "Introduction to Programming",
    chapter: "Getting Started",
    duration: "10 min",
    content: [
      {
        heading: "What is programming?",
        text: "Programming is the process of giving instructions to a computer so it can perform tasks. Every application, website and software system is created using programming.",
      },
      {
        heading: "What is a programming language?",
        text: "A programming language allows humans to communicate instructions to computers. Python, Java, C++ and JavaScript are examples of programming languages.",
      },
      {
        heading: "Why learn Python?",
        text: "Python is beginner-friendly, readable and widely used in web development, automation, artificial intelligence, data science and software development.",
      },
    ],
    code: 'print("Hello, World!")',
    output: "Hello, World!",
    question: "What is programming?",
    options: [
      "Giving instructions to a computer",
      "Designing computer hardware",
      "Browsing the internet",
      "Installing applications",
    ],
    answer: 0,
  },
  {
    title: "Installing Python",
    chapter: "Getting Started",
    duration: "15 min",
    content: [
      {
        heading: "Getting Python ready",
        text: "Python needs an interpreter to execute your programs. The interpreter reads your Python instructions and runs them.",
      },
      {
        heading: "Development environment",
        text: "You can write Python programs using editors such as Visual Studio Code. You can also use the Python interactive shell to experiment with instructions.",
      },
      {
        heading: "Check your installation",
        text: "Open a terminal and enter python --version. This displays the installed Python version when Python is correctly configured.",
      },
    ],
    code: 'print("Python is ready!")',
    output: "Python is ready!",
    question: "Which component executes Python instructions?",
    options: ["Browser", "Python interpreter", "Database", "Monitor"],
    answer: 1,
  },
  {
    title: "Your First Python Program",
    chapter: "Python Fundamentals",
    duration: "15 min",
    content: [
      {
        heading: "Meet the print() function",
        text: "The print() function displays information on the screen. It is one of the first Python instructions you should learn.",
      },
      {
        heading: "Understanding strings",
        text: 'Text enclosed in quotation marks is called a string. For example, "Welcome to CODEVERSE" is a string.',
      },
      {
        heading: "Experiment",
        text: "Try changing the message in the example and observe how the output changes.",
      },
    ],
    code: 'print("Welcome to CODEVERSE!")\nprint("I am learning Python.")',
    output: "Welcome to CODEVERSE!\nI am learning Python.",
    question: "Which function displays output in Python?",
    options: ["show()", "display()", "print()", "write()"],
    answer: 2,
  },
  {
    title: "Variables and Values",
    chapter: "Python Fundamentals",
    duration: "20 min",
    content: [
      {
        heading: "What is a variable?",
        text: "A variable is a named reference used to store a value. It allows us to reuse information throughout a program.",
      },
      {
        heading: "Creating variables",
        text: "In Python, you can create a variable by assigning a value using the equals sign.",
      },
      {
        heading: "Changing values",
        text: "Variables can be reassigned. A variable that initially stores 10 can later store 20.",
      },
    ],
    code: 'name = "Alex"\nage = 20\n\nprint(name)\nprint(age)',
    output: "Alex\n20",
    question: "Which symbol assigns a value to a variable?",
    options: ["==", "=", "!=", "+"],
    answer: 1,
  },
  {
    title: "Python Data Types",
    chapter: "Python Fundamentals",
    duration: "25 min",
    content: [
      {
        heading: "Understanding data types",
        text: "Data types describe the kind of information stored in a variable.",
      },
      {
        heading: "Important Python types",
        text: "Common types include int for integers, float for decimal numbers, str for text and bool for True or False values.",
      },
      {
        heading: "Checking a data type",
        text: "Python provides the type() function to identify the type of a value.",
      },
    ],
    code: 'age = 21\nprice = 99.5\nname = "Alex"\nis_student = True\n\nprint(type(age))',
    output: "<class 'int'>",
    question: "Which data type represents True or False?",
    options: ["str", "int", "float", "bool"],
    answer: 3,
  },
];

const challenges = [
  {
    title: "Your first message",
    task: "Write a Python program that prints: Hello, CODEVERSE!",
    hint: "Use the print() function and put your message inside quotation marks.",
    starter: '# Write your first Python program here',
    expected: "Hello, CODEVERSE!",
  },
  {
    title: "Python is ready",
    task: "Print the message: Python installation checked!",
    hint: "Use print() to display the required message.",
    starter: '# Print the required message here',
    expected: "Python installation checked!",
  },
  {
    title: "Introduce yourself",
    task: 'Print two lines: "My name is Alex" and "I am learning Python".',
    hint: "Use two separate print() statements.",
    starter: '# Print your introduction here',
    expected: "My name is Alex\nI am learning Python",
  },
  {
    title: "Create your variables",
    task: 'Create a variable called name containing "Alex" and age containing 20. Print both values on separate lines.',
    hint: 'Use name = "Alex" and age = 20, then print each variable.',
    starter: '# Create your variables here',
    expected: "Alex\n20",
  },
  {
    title: "Explore data types",
    task: "Create age = 21, price = 99.5, name = 'Alex', and is_student = True. Print the type of each variable.",
    hint: "Use type(variable).__name__ inside print().",
    starter: '# Create four variables and print their data types',
    expected: "int\nfloat\nstr\nbool",
  },
];
const chapters = [
  { title: "Getting Started", ids: [0, 1] },
  { title: "Python Fundamentals", ids: [2, 3, 4] },
];

export default function PythonCourse() {
  const [current, setCurrent] = useState(0);
  const [completed, setCompleted] = useState<number[]>([]);
  const [selected, setSelected] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  const [progressLoaded, setProgressLoaded] = useState(false);
  const [saveStatus, setSaveStatus] = useState("Loading progress...");
  const [lessonCode, setLessonCode] = useState(challenges[0].starter);
  const [lessonOutput, setLessonOutput] = useState("Run your code to see the output here.");
  const [lessonError, setLessonError] = useState("");
  const [lessonRunning, setLessonRunning] = useState(false);
  const [lessonLoading, setLessonLoading] = useState(false);
  const pyodideRef = useRef<PyodideRuntime | null>(null);
  const [challengeStatus, setChallengeStatus] = useState("idle");
  const [showHint, setShowHint] = useState(false);
  const [completedChallenges, setCompletedChallenges] = useState<number[]>([]);
  const challengePoints = completedChallenges.length * 10;

  useEffect(() => {
    let active = true;

    async function loadProgress() {
      try {
        const supabase = createClient();
        const { data: { user }, error: authError } = await supabase.auth.getUser();

        if (!active) return;

        if (authError || !user) {
          setSaveStatus("Sign in to sync your progress");
          setProgressLoaded(true);
          return;
        }

        const { data, error } = await supabase
          .from("learning_progress")
          .select("completed_lessons, completed_challenges, challenge_points")
          .eq("user_id", user.id)
          .eq("course_id", "python")
          .maybeSingle();

        if (!active) return;

        if (error) {
          setSaveStatus("Loading failed: " + error.message);
        } else {
          const saved = (data?.completed_lessons || [])
            .map((id: string) => Number(id))
            .filter((id: number) => Number.isInteger(id) && id >= 0 && id < lessons.length);

          setCompleted(saved);

          const savedChallenges = (data?.completed_challenges || [])
            .map((id: number) => Number(id))
            .filter((id: number) =>
              Number.isInteger(id) && id >= 0 && id < challenges.length
            );

          setCompletedChallenges(savedChallenges);
          setSaveStatus("Progress synced");
        }
      } catch {
        if (active) {
          setSaveStatus("Unable to connect to progress database");
        }
      }

      if (active) setProgressLoaded(true);
    }

    loadProgress();

    return () => {
      active = false;
    };
  }, []);


  const lesson = lessons[current];
  const progress = Math.round((completed.length / lessons.length) * 100);

  function selectLesson(index: number) {
    setCurrent(index);
    setLessonCode(challenges[index].starter);
    setLessonOutput("Run your code to see the output here.");
    setLessonError("");
    setChallengeStatus("idle");
    setShowHint(false);
    setSelected(null);
    setChecked(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function initializeLessonPython() {
    if (pyodideRef.current) return pyodideRef.current;

    setLessonLoading(true);

    try {
      if (!window.loadPyodide) {
        let script = document.querySelector<HTMLScriptElement>(
          'script[src="https://cdn.jsdelivr.net/pyodide/v0.27.7/full/pyodide.js"]'
        );

        if (!script) {
          script = document.createElement("script");
          script.src = "https://cdn.jsdelivr.net/pyodide/v0.27.7/full/pyodide.js";
          script.async = true;
          document.body.appendChild(script);
        }

        await new Promise<void>((resolve, reject) => {
          if (window.loadPyodide) {
            resolve();
          } else {
            script!.addEventListener("load", () => resolve(), { once: true });
            script!.addEventListener(
              "error",
              () => reject(new Error("Could not download Python. Check your internet connection.")),
              { once: true }
            );
          }
        });
      }

      if (!window.loadPyodide) {
        throw new Error("Python runtime failed to initialize.");
      }

      const pyodide = await window.loadPyodide({
        indexURL: "https://cdn.jsdelivr.net/pyodide/v0.27.7/full/",
      });

      pyodideRef.current = pyodide;
      return pyodide;
    } finally {
      setLessonLoading(false);
    }
  }

  async function runLessonCode() {
    if (!lessonCode.trim()) {
      setLessonError("Write some Python code before running.");
      return;
    }

    setLessonRunning(true);
    setLessonError("");
    setLessonOutput("");

    try {
      const pyodide = await initializeLessonPython();
      let capturedOutput = "";

      pyodide.setStdout({
        batched: (text: string) => {
          capturedOutput += text + "\n";
        },
      });

      pyodide.setStderr({
        batched: (text: string) => {
          capturedOutput += text + "\n";
        },
      });

      await pyodide.runPythonAsync(lessonCode);

      const actualOutput = capturedOutput.trim();
      const expectedOutput = challenges[current].expected.trim();

      setLessonOutput(
        actualOutput ||
        "Program executed successfully. No output was produced."
      );

      setChallengeStatus(
        actualOutput === expectedOutput ? "passed" : "retry"
      );

      if (actualOutput === expectedOutput) {
        const updatedChallenges = Array.from(
          new Set([...completedChallenges, current])
        );

        setCompletedChallenges(updatedChallenges);

        if (progressLoaded) {
          const supabase = createClient();

          const { data: { user }, error: authError } =
            await supabase.auth.getUser();

          if (authError || !user) {
            setSaveStatus("Sign in to save challenge rewards");
          } else {
            const { error: saveError } = await supabase
              .from("learning_progress")
              .upsert({
                user_id: user.id,
                course_id: "python",
                completed_lessons: completed.map(String),
                total_lessons: lessons.length,
                completed_challenges: updatedChallenges,
                challenge_points: updatedChallenges.length * 10,
                updated_at: new Date().toISOString(),
              }, {
                onConflict: "user_id,course_id",
              });

            if (saveError) {
              setSaveStatus("Challenge save failed: " + saveError.message);
            } else {
              setSaveStatus("Challenge reward saved successfully");
            }
          }
        }
      }
    } catch (error: unknown) {
      setLessonError(error instanceof Error ? error.message : String(error));
      setChallengeStatus("retry");
    } finally {
      setLessonRunning(false);
    }
  }

  function resetLessonCode() {
    setLessonCode(challenges[current].starter);
    setLessonOutput("Example restored. Press Run Code to execute it.");
    setLessonError("");
    setChallengeStatus("idle");
    setShowHint(false);
  }
  async function markComplete() {
    if (!progressLoaded) return;

    const updated = Array.from(new Set([...completed, current]));
    setCompleted(updated);

    const supabase = createClient();
    setSaveStatus("Saving progress...");

    try {
      const { data: { user }, error: authError } = await supabase.auth.getUser();

      if (authError || !user) {
        setSaveStatus("Please sign in to save progress");
        return;
      }

      const { error } = await supabase
        .from("learning_progress")
        .upsert({
          user_id: user.id,
          course_id: "python",
          completed_lessons: updated.map(String),
          total_lessons: lessons.length,
          completed_challenges: completedChallenges,
          challenge_points: completedChallenges.length * 10,
          updated_at: new Date().toISOString(),
        }, {
          onConflict: "user_id,course_id",
        });

      if (error) {
        setSaveStatus("Save failed: " + error.message);
        return;
      }

      setSaveStatus("Progress saved successfully");
    } catch {
      setSaveStatus("Unable to save progress");
    }

    if (current < lessons.length - 1) {
      selectLesson(current + 1);
    }
  }
  return (
    <main className="min-h-screen bg-[#f7f8f5] text-slate-800">

      <header className="sticky top-0 z-30 flex items-center justify-between border-b border-slate-200 bg-white px-5 py-4 md:px-8">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-600 font-bold text-white">C</div>
          <span className="font-extrabold tracking-tight">CODEVERSE</span>
        </Link>
        <Link href="/learn" className="text-sm font-semibold text-slate-500 hover:text-emerald-700">
          ← All courses
        </Link>
      </header>

      <div className="mx-auto grid max-w-[1500px] lg:grid-cols-[300px_1fr]">

        <aside className="border-b border-slate-200 bg-white p-5 lg:min-h-screen lg:border-b-0 lg:border-r lg:p-7">

          <div className="mb-7">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-3xl">🐍</div>
            <h2 className="mt-4 text-xl font-extrabold">Python Programming</h2>
            <p className="mt-2 text-sm text-slate-400">Beginner to Advanced</p>
          </div>

          <div className="mb-7 rounded-2xl bg-emerald-50 p-4">
            <div className="flex justify-between text-sm font-semibold">
              <span>Course progress</span>
              <span className="text-emerald-700">{progress}%</span>
            </div>
            <div className="mt-3 h-2 overflow-hidden rounded-full bg-emerald-100">
              <div className="h-full rounded-full bg-emerald-600 transition-all" style={{ width: progress + "%" }} />
            </div>
            <p className="mt-2 text-xs text-slate-500">{completed.length} of {lessons.length} preview lessons completed</p>
            <p className="mt-2 text-xs font-medium text-emerald-700">{saveStatus}</p>
          </div>

          <p className="mb-4 text-xs font-bold uppercase tracking-widest text-slate-400">Course curriculum</p>

          {chapters.map(chapter => (
            <div key={chapter.title} className="mb-6">
              <h3 className="mb-3 text-sm font-bold">{chapter.title}</h3>
              <div className="space-y-2">
                {chapter.ids.map(id => (
                  <button
                    key={id}
                    onClick={() => selectLesson(id)}
                    className={`flex w-full items-center gap-3 rounded-xl p-3 text-left text-sm transition ${
                      current === id ? "bg-emerald-50 font-semibold text-emerald-800" : "text-slate-500 hover:bg-slate-50"
                    }`}
                  >
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white text-xs">
                      {completed.includes(id) ? "✓" : id + 1}
                    </span>
                    <span>{lessons[id].title}</span>
                  </button>
                ))}
              </div>
            </div>
          ))}

          <div className="rounded-2xl bg-[#f7f8f5] p-4">
            <span className="text-xl">🌱</span>
            <p className="mt-2 text-sm font-bold">Keep growing!</p>
            <p className="mt-1 text-xs leading-5 text-slate-500">Understand each concept before moving to the next lesson.</p>
          </div>

        </aside>

        <section className="min-w-0 px-5 py-8 pb-24 md:px-10 lg:px-14 lg:py-12">

          <div className="mx-auto max-w-3xl">

            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-400">
              <span>Python Programming</span>
              <span>/</span>
              <span>{lesson.chapter}</span>
              <span>/</span>
              <span className="text-emerald-700">Lesson {current + 1}</span>
            </div>

            <div className="mt-7">
              <span className="rounded-full bg-emerald-100 px-3 py-1.5 text-xs font-bold text-emerald-800">
                LESSON {current + 1}
              </span>
              <h1 className="mt-5 text-3xl font-extrabold tracking-tight md:text-4xl">
                {lesson.title}
              </h1>
              <p className="mt-3 text-sm text-slate-400">◷ {lesson.duration} · Beginner friendly</p>
            </div>

            <div className="mt-9 space-y-8">
              {lesson.content.map((section) => (
                <article key={section.heading}>
                  <h2 className="text-xl font-bold">{section.heading}</h2>
                  <p className="mt-3 text-sm leading-8 text-slate-600 md:text-base">
                    {section.text}
                  </p>
                </article>
              ))}
            </div>

            <div className="mt-9 overflow-hidden rounded-2xl border border-slate-200 bg-[#17251f]">
              <div className="flex items-center justify-between border-b border-white/10 px-5 py-3">
                <span className="text-xs font-semibold text-slate-300">Python example</span>
                <span className="text-xs text-emerald-300">PYTHON</span>
              </div>
              <pre className="overflow-x-auto p-6 text-sm leading-8 text-emerald-200">
                <code>{lesson.code}</code>
              </pre>
              <div className="border-t border-white/10 bg-black/10 px-5 py-4">
                <p className="mb-2 text-xs font-bold uppercase tracking-widest text-slate-400">Expected output</p>
                <pre className="whitespace-pre-wrap text-sm text-white">{lesson.output}</pre>
              </div>
            </div>

            <section className="mt-10 rounded-2xl border border-emerald-200 bg-emerald-50 p-6 md:p-8">
              <div className="mb-6 grid grid-cols-2 gap-3">
                <div className="rounded-xl bg-white p-4">
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Challenges completed</p>
                  <p className="mt-2 text-2xl font-extrabold text-emerald-700">{completedChallenges.length} / {challenges.length}</p>
                </div>
                <div className="rounded-xl bg-white p-4">
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Total points</p>
                  <p className="mt-2 text-2xl font-extrabold text-emerald-700">⭐ {challengePoints}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-3xl">🎯</span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-emerald-700">Coding challenge</p>
                  <h2 className="mt-1 text-xl font-extrabold">{challenges[current].title}</h2>
                </div>
              </div>

              <p className="mt-5 text-sm leading-7 text-slate-700">
                {challenges[current].task}
              </p>

              <button
                onClick={() => setShowHint(!showHint)}
                className="mt-4 rounded-xl border border-emerald-300 bg-white px-4 py-2 text-sm font-bold text-emerald-800 hover:bg-emerald-100"
              >
                {showHint ? "Hide hint" : "💡 Show hint"}
              </button>

              {showHint && (
                <div className="mt-3 rounded-xl bg-white p-4 text-sm leading-7 text-slate-700">
                  {challenges[current].hint}
                </div>
              )}

              <div className="mt-5 rounded-xl bg-white p-4">
                <p className="text-xs font-bold uppercase tracking-widest text-slate-500">Challenge result</p>

                {challengeStatus === "passed" && (
                  <p className="mt-2 font-bold text-emerald-700">
                    🎉 Excellent! Your solution passed the output check.
                  </p>
                )}

                {challengeStatus === "retry" && (
                  <p className="mt-2 font-semibold text-amber-700">
                    Not quite right yet. Review your code and try again.
                  </p>
                )}

                {challengeStatus === "idle" && (
                  <p className="mt-2 text-sm text-slate-500">
                    Write your solution in the editor below and click Run Code.
                  </p>
                )}
              </div>
            </section>
            <section className="mt-10 overflow-hidden rounded-2xl border border-emerald-100 bg-white shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 p-5">
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-emerald-700">Hands-on practice</p>
                  <h2 className="mt-1 text-lg font-extrabold">Try it yourself</h2>
                  <p className="mt-1 text-xs text-slate-500">Change the code and run your own Python program.</p>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={resetLessonCode}
                    disabled={lessonRunning || lessonLoading}
                    className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-bold hover:bg-slate-50 disabled:opacity-40"
                  >
                    ↺ Reset
                  </button>
                  <button
                    onClick={runLessonCode}
                    disabled={lessonRunning || lessonLoading}
                    className="rounded-xl bg-emerald-700 px-5 py-2 text-xs font-bold text-white hover:bg-emerald-800 disabled:opacity-50"
                  >
                    {lessonLoading ? "Loading Python..." : lessonRunning ? "Running..." : "▶ Run Code"}
                  </button>
                </div>
              </div>

              <div className="bg-[#101915]">
                <div className="flex items-center justify-between border-b border-white/10 px-5 py-3">
                  <span className="text-xs font-semibold text-slate-300">main.py</span>
                  <span className="text-xs text-emerald-300">PYTHON</span>
                </div>

                <Editor
                  height="280px"
                  language="python"
                  theme="vs-dark"
                  value={lessonCode}
                  onChange={(value) => { setLessonCode(value || ""); setChallengeStatus("idle"); }}
                  options={{
                    minimap: { enabled: false },
                    fontSize: 14,
                    lineNumbers: "on",
                    scrollBeyondLastLine: false,
                    automaticLayout: true,
                    padding: { top: 16 },
                    wordWrap: "on",
                  }}
                />
              </div>

              <div className="border-t border-slate-200 bg-slate-50 p-5">
                <p className="mb-3 text-xs font-bold uppercase tracking-widest text-slate-500">
                  Terminal · Output
                </p>

                {lessonError ? (
                  <pre className="whitespace-pre-wrap break-words rounded-xl bg-red-50 p-4 text-sm text-red-700">
                    {lessonError}
                  </pre>
                ) : (
                  <pre className="min-h-12 whitespace-pre-wrap break-words rounded-xl bg-[#17251f] p-4 text-sm leading-7 text-emerald-200">
                    {lessonOutput}
                  </pre>
                )}

                <p className="mt-3 text-xs text-slate-400">
                  Python runs directly in your browser using Pyodide.
                </p>
              </div>
            </section>

            <section className="mt-10 rounded-2xl border border-emerald-100 bg-white p-6 md:p-8">
              <div className="flex items-center gap-3">
                <span className="text-2xl">🧠</span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-emerald-700">Knowledge check</p>
                  <h2 className="mt-1 text-lg font-bold">Test your understanding</h2>
                </div>
              </div>

              <p className="mt-6 font-semibold">{lesson.question}</p>

              <div className="mt-5 space-y-3">
                {lesson.options.map((option, index) => (
                  <button
                    key={option}
                    onClick={() => { setSelected(index); setChecked(false); }}
                    className={`w-full rounded-xl border p-4 text-left text-sm transition ${
                      selected === index ? "border-emerald-500 bg-emerald-50 text-emerald-800" : "border-slate-200 hover:border-emerald-300"
                    }`}
                  >
                    <span className="mr-3 font-bold">{String.fromCharCode(65 + index)}.</span>
                    {option}
                  </button>
                ))}
              </div>

              <button
                disabled={selected === null}
                onClick={() => setChecked(true)}
                className="mt-6 rounded-xl bg-emerald-700 px-6 py-3 text-sm font-bold text-white transition hover:bg-emerald-800 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Check answer
              </button>

              {checked && (
                <div className={`mt-5 rounded-xl p-4 text-sm font-semibold ${
                  selected === lesson.answer ? "bg-emerald-50 text-emerald-800" : "bg-amber-50 text-amber-800"
                }`}>
                  {selected === lesson.answer ? "🎉 Correct! Excellent work." : "Not quite! Review the lesson and try again."}
                </div>
              )}
            </section>

            <div className="mt-9 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-7">
              <button
                disabled={current === 0}
                onClick={() => selectLesson(current - 1)}
                className="rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold disabled:opacity-30"
              >
                ← Previous lesson
              </button>

              <button
                disabled={!checked || selected !== lesson.answer}
                onClick={markComplete}
                className="rounded-xl bg-emerald-700 px-6 py-3 text-sm font-bold text-white hover:bg-emerald-800 disabled:cursor-not-allowed disabled:opacity-40"
              >
                {current === lessons.length - 1 ? "Finish course preview ✓" : "Complete & continue →"}
              </button>
            </div>

            {completed.length === lessons.length && (
              <div className="mt-10 overflow-hidden rounded-3xl border border-emerald-200 bg-white shadow-sm">
                <div className="bg-emerald-700 px-8 py-10 text-center text-white">
                  <div className="text-5xl">🏆</div>
                  <p className="mt-4 text-xs font-bold tracking-widest text-emerald-100">COURSE PREVIEW COMPLETED</p>
                  <h2 className="mt-3 text-3xl font-extrabold">Congratulations!</h2>
                  <p className="mt-3 text-sm text-emerald-50">You&apos;ve completed every available Python preview lesson.</p>
                </div>
                <div className="p-8 text-center">
                  <div className="text-3xl font-extrabold text-emerald-700">100%</div>
                  <p className="mt-1 text-sm text-slate-500">Preview completion</p>
                  <div className="mx-auto mt-5 h-2 max-w-sm overflow-hidden rounded-full bg-emerald-100">
                    <div className="h-full w-full rounded-full bg-emerald-600" />
                  </div>
                  <p className="mt-5 text-sm text-slate-600">5 of 5 lessons completed · Python Programming</p>
                  <button
                    onClick={() => selectLesson(0)}
                    className="mt-7 rounded-xl bg-emerald-700 px-6 py-3 text-sm font-bold text-white hover:bg-emerald-800"
                  >
                    Review lessons again
                  </button>
                </div>
              </div>
            )}

            <p className="mt-12 text-center text-xs text-slate-400">
              CODEVERSE · Learn at your own pace. 🌱
            </p>

          </div>
        </section>
      </div>
    </main>
  );
}



















