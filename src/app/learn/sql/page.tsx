"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Editor from "@monaco-editor/react";
import initSqlJs, { type Database } from "sql.js";
import { createClient } from "@/lib/supabase/client";

const lessons = [
  {
    title: "Introduction to SQL",
    chapter: "SQL Fundamentals",
    description: "Understand databases, tables and SQL.",
    explanation: "SQL stands for Structured Query Language. It is used to communicate with relational databases. Information is organised into tables containing rows and columns.",
    example: "SELECT * FROM students;",
    task: "Display every record from the students table.",
    starter: "SELECT * FROM students;",
    hint: "Use SELECT * to retrieve every column."
  },
  {
    title: "Selecting Columns",
    chapter: "SQL Fundamentals",
    description: "Retrieve specific information.",
    explanation: "SELECT allows you to choose which columns appear in your results. Instead of retrieving everything, you can request only the information you need.",
    example: "SELECT name, age FROM students;",
    task: "Display only the name and age columns.",
    starter: "SELECT name, age\nFROM students;",
    hint: "Write the column names after SELECT."
  },
  {
    title: "Filtering with WHERE",
    chapter: "SQL Fundamentals",
    description: "Find records matching conditions.",
    explanation: "WHERE filters rows according to a condition. You can use operators such as =, >, <, >=, <= and !=.",
    example: "SELECT * FROM students WHERE age > 20;",
    task: "Find students whose age is greater than 20.",
    starter: "SELECT * FROM students\nWHERE age > 20;",
    hint: "Use WHERE age > 20."
  },
  {
    title: "Sorting with ORDER BY",
    chapter: "SQL Fundamentals",
    description: "Sort query results.",
    explanation: "ORDER BY sorts results. ASC sorts in ascending order and DESC sorts in descending order.",
    example: "SELECT * FROM students ORDER BY age DESC;",
    task: "Display students ordered by age, youngest first.",
    starter: "SELECT * FROM students\nORDER BY age ASC;",
    hint: "Use ORDER BY age ASC."
  },
  {
    title: "Limiting Results",
    chapter: "SQL Fundamentals",
    description: "Retrieve only a specific number of rows.",
    explanation: "LIMIT restricts how many records are returned. It is especially useful when working with large databases.",
    example: "SELECT * FROM students LIMIT 3;",
    task: "Display only the first three students.",
    starter: "SELECT * FROM students\nLIMIT 3;",
    hint: "Add LIMIT 3 to your query."
  },
  {
    title: "Adding Records",
    chapter: "Modifying Data",
    description: "Insert new information into tables.",
    explanation: "INSERT INTO adds new records. Specify the table, column names and the values you want to store.",
    example: "INSERT INTO students (name, age, grade) VALUES ('Alex', 21, 'A');",
    task: "Add a student named Alex, aged 21, with grade A.",
    starter: "INSERT INTO students (name, age, grade)\nVALUES ('Alex', 21, 'A');",
    hint: "Use INSERT INTO followed by VALUES."
  },
  {
    title: "Updating Records",
    chapter: "Modifying Data",
    description: "Change existing database information.",
    explanation: "UPDATE modifies existing records. Always use a WHERE condition when you only want to update particular rows.",
    example: "UPDATE students SET grade = 'A' WHERE name = 'Sam';",
    task: "Change Sam's grade to A.",
    starter: "UPDATE students\nSET grade = 'A'\nWHERE name = 'Sam';",
    hint: "Use UPDATE, SET and WHERE."
  },
  {
    title: "Deleting Records",
    chapter: "Modifying Data",
    description: "Remove unwanted records.",
    explanation: "DELETE FROM removes records from a table. A WHERE condition identifies which records should be removed.",
    example: "DELETE FROM students WHERE name = 'Alex';",
    task: "Delete the student named Alex.",
    starter: "DELETE FROM students\nWHERE name = 'Alex';",
    hint: "Use DELETE FROM with a WHERE condition."
  },
  {
    title: "Aggregate Functions",
    chapter: "Intermediate SQL",
    description: "Calculate totals and averages.",
    explanation: "COUNT counts records, SUM adds numeric values, AVG calculates averages, MIN finds the smallest value and MAX finds the largest value.",
    example: "SELECT COUNT(*) FROM students;",
    task: "Count the total number of students.",
    starter: "SELECT COUNT(*) AS total_students\nFROM students;",
    hint: "Use COUNT(*)."
  },
  {
    title: "Understanding JOIN",
    chapter: "Intermediate SQL",
    description: "Combine information from multiple tables.",
    explanation: "JOIN combines related records from multiple tables. An INNER JOIN returns records where the joining condition matches in both tables.",
    example: "SELECT students.name, courses.course_name FROM students INNER JOIN enrollments ON students.id = enrollments.student_id INNER JOIN courses ON enrollments.course_id = courses.id;",
    task: "Display student names alongside their enrolled course names.",
    starter: "SELECT students.name, courses.course_name\nFROM students\nINNER JOIN enrollments ON students.id = enrollments.student_id\nINNER JOIN courses ON enrollments.course_id = courses.id;",
    hint: "Join students to enrollments, then enrollments to courses."
  }
];

export default function SQLPage() {
  const database = useRef<Database | null>(null);

  const [code, setCode] = useState(lessons[0].starter);
  const [current, setCurrent] = useState(0);
  const [completed, setCompleted] = useState<string[]>([]);
  const [results, setResults] = useState<{ columns: string[]; values: unknown[][] }[]>([]);
  const [error, setError] = useState("");
  const [engineReady, setEngineReady] = useState(false);
  const [progressLoaded, setProgressLoaded] = useState(false);
  const [status, setStatus] = useState("Loading SQL engine...");
  const [saveStatus, setSaveStatus] = useState("");

  useEffect(() => {
    let active = true;

    async function initialize() {
      try {
        const SQL = await initSqlJs({
          locateFile: () => "/sql-wasm.wasm"
        });

        const db = new SQL.Database();

        db.run(`
          CREATE TABLE students (
            id INTEGER PRIMARY KEY,
            name TEXT NOT NULL,
            age INTEGER,
            grade TEXT
          );

          CREATE TABLE courses (
            id INTEGER PRIMARY KEY,
            course_name TEXT NOT NULL
          );

          CREATE TABLE enrollments (
            student_id INTEGER,
            course_id INTEGER
          );

          INSERT INTO students VALUES
            (1, 'Sam', 19, 'B'),
            (2, 'Alex', 21, 'A'),
            (3, 'Jordan', 22, 'A'),
            (4, 'Taylor', 20, 'B'),
            (5, 'Morgan', 24, 'A');

          INSERT INTO courses VALUES
            (1, 'Python'),
            (2, 'JavaScript'),
            (3, 'SQL');

          INSERT INTO enrollments VALUES
            (1, 1),
            (2, 2),
            (3, 3),
            (4, 1),
            (5, 3);
        `);

        if (!active) {
          db.close();
          return;
        }

        database.current = db;
        setEngineReady(true);
        setStatus("SQLite is ready. You can execute real SQL queries.");

        const supabase = createClient();
        const { data: { user } } = await supabase.auth.getUser();

        if (user) {
          const { data } = await supabase
            .from("learning_progress")
            .select("completed_lessons")
            .eq("user_id", user.id)
            .eq("course_id", "sql")
            .maybeSingle();

          if (active && data?.completed_lessons) {
            setCompleted(
              data.completed_lessons
                .filter((id: string) => lessons.some((lesson, index) => String(index) === id))
            );
          }
        }

        if (active) setProgressLoaded(true);
      } catch (err) {
        if (active) {
          setStatus("Unable to initialize SQLite. Please refresh the page.");
          setError(err instanceof Error ? err.message : "Unknown error");
        }
      }
    }

    initialize();

    return () => {
      active = false;
      database.current?.close();
      database.current = null;
    };
  }, []);

  function runQuery() {
    if (!database.current) return;

    setError("");
    setResults([]);

    try {
      const output = database.current.exec(code);
      setResults(output);
      setStatus(
        output.length
          ? `Query executed successfully. ${output[0].values.length} rows returned.`
          : "Query executed successfully. Database updated."
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : "SQL execution failed.");
      setStatus("Query failed.");
    }
  }

  async function markComplete() {
    if (!progressLoaded) return;

    const updated = Array.from(new Set([...completed, String(current)]));
    setCompleted(updated);
    setSaveStatus("Saving progress...");

    try {
      const supabase = createClient();
      const { data: { user }, error: authError } = await supabase.auth.getUser();

      if (authError || !user) {
        setSaveStatus("Sign in to save your progress.");
        return;
      }

      const { error: saveError } = await supabase
        .from("learning_progress")
        .upsert({
          user_id: user.id,
          course_id: "sql",
          completed_lessons: updated,
          total_lessons: lessons.length,
          updated_at: new Date().toISOString()
        }, {
          onConflict: "user_id,course_id"
        });

      if (saveError) {
        setSaveStatus("Save failed: " + saveError.message);
        return;
      }

      setSaveStatus("Progress saved successfully!");
    } catch {
      setSaveStatus("Unable to save progress.");
    }
  }

  function selectLesson(index: number) {
    setCurrent(index);
    setCode(lessons[index].starter);
    setResults([]);
    setError("");
    setSaveStatus("");
  }

  const progress = Math.round((completed.length / lessons.length) * 100);
  const lesson = lessons[current];

  return (
    <main className="min-h-screen bg-[#f7f8f5] text-slate-800">
      <header className="sticky top-0 z-30 flex items-center justify-between border-b border-slate-200 bg-white px-5 py-4 md:px-8">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-600 font-bold text-white">C</div>
          <span className="font-extrabold tracking-tight">CODEVERSE</span>
        </Link>
        <Link href="/learn" className="text-sm font-semibold text-emerald-700 hover:text-emerald-900">
          All courses →
        </Link>
      </header>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-8">
        <section className="rounded-3xl bg-emerald-900 p-7 text-white md:p-10">
          <p className="text-sm font-semibold uppercase tracking-widest text-emerald-200">Database Development</p>
          <h1 className="mt-3 text-4xl font-black md:text-5xl">Learn SQL</h1>
          <p className="mt-4 max-w-2xl leading-7 text-emerald-100">
            Learn how to query, organise and manage databases through practical lessons and a real SQL workspace.
          </p>
          <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-3">
            <div className="rounded-2xl bg-white/10 p-4">
              <p className="text-2xl font-black">{lessons.length}</p>
              <p className="text-sm text-emerald-100">Lessons</p>
            </div>
            <div className="rounded-2xl bg-white/10 p-4">
              <p className="text-2xl font-black">{completed.length}</p>
              <p className="text-sm text-emerald-100">Completed</p>
            </div>
            <div className="col-span-2 rounded-2xl bg-white/10 p-4 sm:col-span-1">
              <p className="text-2xl font-black">{progress}%</p>
              <p className="text-sm text-emerald-100">Course progress</p>
            </div>
          </div>
          <div className="mt-5 h-2 overflow-hidden rounded-full bg-white/20">
            <div className="h-full rounded-full bg-emerald-300 transition-all" style={{ width: `${progress}%` }} />
          </div>
        </section>

        <div className="mt-8 grid gap-7 lg:grid-cols-[300px_1fr]">
          <aside className="h-fit rounded-3xl border border-slate-200 bg-white p-5">
            <h2 className="mb-4 text-lg font-black">Course lessons</h2>
            <div className="space-y-2">
              {lessons.map((item, index) => (
                <button
                  key={item.title}
                  onClick={() => selectLesson(index)}
                  className={`w-full rounded-xl p-3 text-left transition ${
                    current === index ? "bg-emerald-50 text-emerald-800 ring-1 ring-emerald-200" : "hover:bg-slate-50"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-bold">{index + 1}. {item.title}</span>
                    <span>{completed.includes(String(index)) ? "✓" : "○"}</span>
                  </div>
                  <p className="mt-1 text-xs text-slate-400">{item.chapter}</p>
                </button>
              ))}
            </div>
          </aside>

          <div className="min-w-0 space-y-6">
            <section className="rounded-3xl border border-slate-200 bg-white p-6 md:p-8">
              <p className="text-xs font-bold uppercase tracking-widest text-emerald-700">{lesson.chapter}</p>
              <h2 className="mt-2 text-3xl font-black">{lesson.title}</h2>
              <p className="mt-2 text-slate-500">{lesson.description}</p>

              <div className="mt-6 rounded-2xl bg-[#f7f8f5] p-5">
                <h3 className="font-bold">Understand the concept</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">{lesson.explanation}</p>
              </div>

              <div className="mt-5">
                <h3 className="mb-3 font-bold">Example query</h3>
                <pre className="overflow-x-auto rounded-2xl bg-slate-950 p-5 text-sm leading-7 text-emerald-300">
                  {lesson.example}
                </pre>
              </div>

              <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 p-5">
                <h3 className="font-bold text-amber-900">Your practice task</h3>
                <p className="mt-2 text-sm leading-6 text-amber-800">{lesson.task}</p>
                <p className="mt-3 text-xs text-amber-700">Hint: {lesson.hint}</p>
              </div>
            </section>

            <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 p-5">
                <div>
                  <h3 className="font-black">SQL Playground</h3>
                  <p className="mt-1 text-xs text-slate-500">SQLite · Runs directly in your browser</p>
                </div>
                <span className={`rounded-full px-3 py-1 text-xs font-bold ${engineReady ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-700"}`}>
                  {engineReady ? "● Engine ready" : "● Loading engine"}
                </span>
              </div>

              <div className="h-[320px]">
                <Editor
                  height="320px"
                  language="sql"
                  theme="vs-dark"
                  value={code}
                  onChange={(value) => setCode(value || "")}
                  options={{
                    minimap: { enabled: false },
                    fontSize: 14,
                    automaticLayout: true,
                    scrollBeyondLastLine: false,
                    padding: { top: 16 }
                  }}
                />
              </div>

              <div className="flex flex-wrap items-center gap-3 border-t border-slate-200 p-5">
                <button
                  onClick={runQuery}
                  disabled={!engineReady}
                  className="rounded-xl bg-emerald-700 px-6 py-3 text-sm font-bold text-white hover:bg-emerald-800 disabled:opacity-50"
                >
                  ▶ Run SQL
                </button>
                <button
                  onClick={() => {
                    setCode(lesson.starter);
                    setResults([]);
                    setError("");
                  }}
                  className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold hover:bg-slate-50"
                >
                  Reset query
                </button>
              </div>

              <div className="border-t border-slate-200 p-5">
                <h3 className="font-bold">Query output</h3>
                <p className="mt-2 text-xs text-slate-500">{status}</p>
                {error && <pre className="mt-3 overflow-x-auto rounded-xl bg-red-50 p-4 text-sm text-red-700">{error}</pre>}
                {results.map((result, index) => (
                  <div key={index} className="mt-4 overflow-x-auto">
                    <table className="w-full border-collapse text-left text-sm">
                      <thead>
                        <tr className="bg-slate-100">
                          {result.columns.map((column) => (
                            <th key={column} className="border border-slate-200 px-4 py-3 font-bold">{column}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {result.values.map((row, rowIndex) => (
                          <tr key={rowIndex}>
                            {row.map((value, columnIndex) => (
                              <td key={columnIndex} className="border border-slate-200 px-4 py-3">{String(value ?? "NULL")}</td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                    {result.values.length === 0 && <p className="mt-3 text-sm text-slate-500">The query returned no rows.</p>}
                  </div>
                ))}
              </div>
            </section>

            <section className="rounded-3xl border border-slate-200 bg-white p-6">
              <h3 className="text-lg font-black">Complete this lesson</h3>
              <p className="mt-2 text-sm text-slate-500">Run your query, review the output, and mark this lesson complete when you are ready.</p>
              <button
                onClick={markComplete}
                disabled={!progressLoaded}
                className="mt-5 w-full rounded-xl bg-emerald-700 px-5 py-3 font-bold text-white hover:bg-emerald-800 disabled:opacity-50 sm:w-auto"
              >
                {completed.includes(String(current)) ? "✓ Lesson completed" : "Mark lesson as complete"}
              </button>
              <p className="mt-3 text-sm text-emerald-700">{saveStatus}</p>
              <div className="mt-6 flex flex-wrap justify-between gap-3">
                <button
                  onClick={() => selectLesson(Math.max(0, current - 1))}
                  disabled={current === 0}
                  className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold disabled:opacity-40"
                >
                  ← Previous
                </button>
                <button
                  onClick={() => selectLesson(Math.min(lessons.length - 1, current + 1))}
                  disabled={current === lessons.length - 1}
                  className="rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white disabled:opacity-40"
                >
                  Next lesson →
                </button>
              </div>
            </section>
          </div>
        </div>
      </div>
    </main>
  );
}