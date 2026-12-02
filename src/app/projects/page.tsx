"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";

const projects = [
  {
    id: 1,
    title: "Personal Portfolio Website",
    category: "Web Development",
    level: "Beginner",
    duration: "2–3 days",
    description: "Create a professional website to showcase your skills, projects and achievements.",
    skills: ["HTML", "CSS", "JavaScript", "Responsive Design"],
    steps: [
      { title: "Plan your portfolio", detail: "Decide which sections your website needs: About Me, Skills, Projects and Contact." },
      { title: "Build the HTML structure", detail: "Create the page sections using semantic HTML elements." },
      { title: "Design with CSS", detail: "Add colours, typography, spacing, layouts and responsive styles." },
      { title: "Add JavaScript interactions", detail: "Create a mobile navigation menu and interactive elements." },
      { title: "Test and publish", detail: "Test on mobile and desktop, fix issues and publish your website." }
    ],
    code: "<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"UTF-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n  <title>My Portfolio</title>\n</head>\n<body>\n  <h1>Hello, I'm a Developer!</h1>\n  <p>Welcome to my portfolio.</p>\n</body>\n</html>",
    portfolio: "Designed and developed a responsive personal portfolio website using HTML, CSS and JavaScript."
  },
  {
    id: 2,
    title: "Smart Calculator",
    category: "Python Development",
    level: "Beginner",
    duration: "1–2 days",
    description: "Build a calculator that performs mathematical operations and handles invalid inputs.",
    skills: ["Python", "Functions", "Conditions", "Exception Handling"],
    steps: [
      { title: "Understand the requirements", detail: "Support addition, subtraction, multiplication and division." },
      { title: "Create calculation functions", detail: "Write separate functions for each mathematical operation." },
      { title: "Build the user interface", detail: "Ask the user for two numbers and an operation." },
      { title: "Handle errors", detail: "Prevent invalid inputs and division by zero." },
      { title: "Test your calculator", detail: "Test every operation with positive, negative and decimal numbers." }
    ],
    code: "def add(a, b):\n    return a + b\n\ndef subtract(a, b):\n    return a - b\n\ndef multiply(a, b):\n    return a * b\n\ndef divide(a, b):\n    if b == 0:\n        return \"Cannot divide by zero\"\n    return a / b\n\nprint(add(10, 5))\nprint(divide(10, 2))",
    portfolio: "Developed a Python calculator with reusable functions and error handling."
  },
  {
    id: 3,
    title: "Task Manager",
    category: "Web Development",
    level: "Intermediate",
    duration: "4–5 days",
    description: "Build a task management application to create, complete and organise daily tasks.",
    skills: ["React", "TypeScript", "CSS", "Local Storage"],
    steps: [
      { title: "Design the dashboard", detail: "Create a clean interface showing tasks and completion status." },
      { title: "Add new tasks", detail: "Build a form that accepts task titles and descriptions." },
      { title: "Manage tasks", detail: "Implement complete, edit and delete functionality." },
      { title: "Save tasks", detail: "Use browser local storage to preserve tasks after refreshing." },
      { title: "Improve the experience", detail: "Add filters, empty states and responsive layouts." }
    ],
    code: "const tasks = [\n  { id: 1, title: \"Learn React\", done: false },\n  { id: 2, title: \"Build a project\", done: false }\n];\n\nconst completed = tasks.filter(task => task.done);\nconsole.log(completed);",
    portfolio: "Built an interactive task management application with task creation, completion and filtering."
  },
  {
    id: 4,
    title: "Student Management System",
    category: "Python Development",
    level: "Intermediate",
    duration: "5–7 days",
    description: "Create an application to manage student records, marks and academic information.",
    skills: ["Python", "SQL", "CRUD", "Database Design"],
    steps: [
      { title: "Plan the data model", detail: "Identify student details, subjects, marks and unique student IDs." },
      { title: "Create the database", detail: "Design tables and relationships using SQLite." },
      { title: "Add student records", detail: "Implement student creation and validation." },
      { title: "Manage records", detail: "Add search, editing and deletion features." },
      { title: "Generate reports", detail: "Calculate marks, averages and student performance." }
    ],
    code: "import sqlite3\n\nconnection = sqlite3.connect(\"students.db\")\ncursor = connection.cursor()\n\ncursor.execute('''\nCREATE TABLE IF NOT EXISTS students (\n    id INTEGER PRIMARY KEY,\n    name TEXT NOT NULL,\n    marks INTEGER\n)\n''')\n\nconnection.commit()\nconnection.close()",
    portfolio: "Developed a student management application using Python and SQLite for storing and managing academic records."
  },
  {
    id: 5,
    title: "Weather Dashboard",
    category: "Web Development",
    level: "Intermediate",
    duration: "3–5 days",
    description: "Create a weather dashboard that retrieves and displays live weather information.",
    skills: ["JavaScript", "React", "REST APIs", "JSON"],
    steps: [
      { title: "Design the dashboard", detail: "Create a search box, weather summary and forecast layout." },
      { title: "Understand APIs", detail: "Learn how HTTP requests and JSON responses work." },
      { title: "Connect a weather API", detail: "Use a weather provider and configure an API key." },
      { title: "Display weather data", detail: "Show temperature, conditions, humidity and wind." },
      { title: "Handle errors", detail: "Handle invalid cities, loading states and network failures." }
    ],
    code: "async function getWeather(city) {\n  const url = `YOUR_WEATHER_API_URL`;\n  const response = await fetch(url);\n\n  if (!response.ok) {\n    throw new Error(\"Unable to retrieve weather\");\n  }\n\n  return await response.json();\n}\n\n// Connect your chosen weather provider before use.",
    portfolio: "Created a weather dashboard that retrieves and displays weather information through a REST API."
  },
  {
    id: 6,
    title: "AI Chat Application",
    category: "Artificial Intelligence",
    level: "Advanced",
    duration: "1–2 weeks",
    description: "Build a conversational AI application with a chat interface and an AI service integration.",
    skills: ["React", "TypeScript", "Python", "APIs", "Backend Development"],
    steps: [
      { title: "Create the chat interface", detail: "Build a responsive conversation screen with message bubbles." },
      { title: "Develop the backend", detail: "Create a server endpoint to receive user messages." },
      { title: "Connect an AI service", detail: "Integrate an AI provider securely through the backend." },
      { title: "Add conversation history", detail: "Store and retrieve messages for each conversation." },
      { title: "Improve the application", detail: "Add loading indicators, error handling and conversation controls." }
    ],
    code: "async function sendMessage(message: string) {\n  const response = await fetch(\"/api/chat\", {\n    method: \"POST\",\n    headers: { \"Content-Type\": \"application/json\" },\n    body: JSON.stringify({ message })\n  });\n\n  if (!response.ok) {\n    throw new Error(\"Message request failed\");\n  }\n\n  return response.json();\n}\n\n// Implement /api/chat on your backend.",
    portfolio: "Developed a conversational AI application with a responsive frontend and backend AI integration."
  }
];

export default function ProjectsPage() {
  const [selected, setSelected] = useState(0);
  const [completed, setCompleted] = useState<Record<number, number[]>>({});
  const [progressLoaded, setProgressLoaded] = useState(false);
  const [saveStatus, setSaveStatus] = useState("Loading project progress...");
  const [category, setCategory] = useState("All");
  const [level, setLevel] = useState("All");
  const [copied, setCopied] = useState(false);

  const project = projects[selected];
  const done = completed[project.id] || [];

  const categories = ["All", ...Array.from(new Set(projects.map(p => p.category)))];

  const filtered = projects.filter(p =>
    (category === "All" || p.category === category) &&
    (level === "All" || p.level === level)
  );

  useEffect(() => {
    let cancelled = false;

    async function loadProjectProgress() {
      const supabase = createClient();

      try {
        const { data: { user }, error: authError } = await supabase.auth.getUser();

        if (authError) throw authError;

        if (!user) {
          if (!cancelled) {
            setSaveStatus("Sign in to sync project progress");
            setProgressLoaded(true);
          }
          return;
        }

        const { data, error } = await supabase
          .from("project_progress")
          .select("project_id, completed_steps")
          .eq("user_id", user.id);

        if (error) throw error;

        const restored: Record<number, number[]> = {};

        (data || []).forEach(row => {
          restored[row.project_id] = row.completed_steps || [];
        });

        if (!cancelled) {
          setCompleted(restored);
          setSaveStatus("Project progress synced successfully");
          setProgressLoaded(true);
        }
      } catch (error) {
        console.error("Project progress loading failed:", error);

        if (!cancelled) {
          setSaveStatus("Could not load project progress");
          setProgressLoaded(true);
        }
      }
    }

    loadProjectProgress();

    return () => {
      cancelled = true;
    };
  }, []);

  async function toggleStep(index: number) {
    if (!progressLoaded) return;

    const current = completed[project.id] || [];
    const updated = current.includes(index)
      ? current.filter(item => item !== index)
      : [...current, index];

    const next = { ...completed, [project.id]: updated };
    setCompleted(next);

    setSaveStatus("Saving project progress...");

    try {
      const supabase = createClient();
      const { data: { user }, error: authError } = await supabase.auth.getUser();

      if (authError) throw authError;

      if (!user) {
        setSaveStatus("Sign in to sync project progress");
        return;
      }

      const { error } = await supabase
        .from("project_progress")
        .upsert(
          {
            user_id: user.id,
            project_id: project.id,
            completed_steps: updated,
            updated_at: new Date().toISOString(),
          },
          { onConflict: "user_id,project_id" }
        );

      if (error) throw error;

      setSaveStatus("Project progress synced successfully");
    } catch (error) {
      console.error("Project progress saving failed:", error);
      setSaveStatus("Could not save project progress");
    }
  }

  async function copyCode() {
    try {
      await navigator.clipboard.writeText(project.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  function chooseProject(id: number) {
    const index = projects.findIndex(p => p.id === id);
    if (index !== -1) setSelected(index);
  }

  const totalCompleted = projects.filter(p =>
    (completed[p.id] || []).length === p.steps.length
  ).length;

  return (
    <main className="min-h-screen bg-[#f7f8f4] text-slate-800">
      <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4">
          <Link href="/" className="text-2xl font-black text-emerald-700">
            CODEVERSE<span className="text-slate-400">.</span>
          </Link>
          <div className="flex gap-3">
            <Link href="/learn" className="rounded-xl px-3 py-2 text-sm font-semibold hover:bg-emerald-50">Learn</Link>
            <Link href="/challenges" className="rounded-xl px-3 py-2 text-sm font-semibold hover:bg-emerald-50">Challenges</Link>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-4 py-8">
        <section className="mb-8 rounded-3xl bg-gradient-to-r from-emerald-900 to-teal-700 p-7 text-white md:p-10">
          <p className="text-sm font-bold uppercase tracking-widest text-emerald-200">Learn by building</p>
          <h1 className="mt-3 text-3xl font-black md:text-4xl">Real-World Projects Centre</h1>
          <p className="mt-3 max-w-2xl leading-7 text-emerald-50">
            Turn your programming knowledge into practical skills. Follow guided project plans and build a portfolio you can be proud of.
          </p>
          <div className="mt-7 flex flex-wrap gap-8">
            <div><p className="text-3xl font-black">{projects.length}</p><p className="text-sm text-emerald-100">Projects</p></div>
            <div><p className="text-3xl font-black">{totalCompleted}</p><p className="text-sm text-emerald-100">Completed</p></div>
          </div>
        </section>

        <section className="mb-6 rounded-2xl border border-slate-200 bg-white p-5">
          <h2 className="mb-4 font-bold">Explore Projects</h2>
          <div className="flex flex-wrap gap-2">
            {categories.map(item => (
              <button key={item} onClick={() => setCategory(item)}
                className={`rounded-full px-4 py-2 text-sm font-semibold ${category === item ? "bg-emerald-700 text-white" : "bg-slate-100 text-slate-600 hover:bg-emerald-50"}`}>
                {item}
              </button>
            ))}
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            {["All", "Beginner", "Intermediate", "Advanced"].map(item => (
              <button key={item} onClick={() => setLevel(item)}
                className={`rounded-lg border px-4 py-2 text-sm font-semibold ${level === item ? "border-emerald-600 bg-emerald-50 text-emerald-800" : "border-slate-200 text-slate-600"}`}>
                {item}
              </button>
            ))}
          </div>
        </section>

        <div className="grid gap-6 lg:grid-cols-[330px_1fr]">
          <aside className="space-y-3">
            <h2 className="font-bold">Project Library ({filtered.length})</h2>
            {filtered.map(item => {
              const index = projects.findIndex(p => p.id === item.id);
              const progress = completed[item.id] || [];
              return (
                <button key={item.id} onClick={() => chooseProject(item.id)}
                  className={`w-full rounded-2xl border p-4 text-left transition ${selected === index ? "border-emerald-500 bg-emerald-50 shadow-sm" : "border-slate-200 bg-white hover:border-emerald-300"}`}>
                  <div className="flex justify-between gap-2">
                    <span className="font-bold">{item.title}</span>
                    {progress.length === item.steps.length && <span className="text-emerald-600">✓</span>}
                  </div>
                  <p className="mt-2 text-xs text-slate-500">{item.category} • {item.level}</p>
                  <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-slate-200">
                    <div className="h-full rounded-full bg-emerald-500" style={{ width: `${progress.length / item.steps.length * 100}%` }} />
                  </div>
                  <p className="mt-2 text-xs text-slate-500">{progress.length}/{item.steps.length} milestones</p>
                </button>
              );
            })}
            {filtered.length === 0 && <p className="rounded-xl bg-white p-5 text-sm text-slate-500">No projects match these filters.</p>}
          </aside>

          <section className="min-w-0 space-y-5">
            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <div className="flex flex-wrap gap-2">
                <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-800">{project.level}</span>
                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">{project.category}</span>
                <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700">{project.duration}</span>
              </div>
              <h2 className="mt-5 text-2xl font-black md:text-3xl">{project.title}</h2>
              <p className="mt-3 leading-7 text-slate-600">{project.description}</p>
              <h3 className="mt-6 text-sm font-bold">Skills you&apos;ll practise</h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {project.skills.map(skill => <span key={skill} className="rounded-lg bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-800">{skill}</span>)}
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="text-xl font-black">Project Roadmap</h3>
                <span className="text-sm font-semibold text-emerald-700">{done.length}/{project.steps.length} completed</span>
              </div>
              <div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-100">
                <div className="h-full rounded-full bg-emerald-500 transition-all" style={{ width: `${done.length / project.steps.length * 100}%` }} />
              </div>
              <div className="mt-6 space-y-4">
                {project.steps.map((step, index) => (
                  <label key={index} className={`flex cursor-pointer gap-4 rounded-xl border p-4 transition ${done.includes(index) ? "border-emerald-200 bg-emerald-50" : "border-slate-100 hover:bg-slate-50"}`}>
                    <input type="checkbox" checked={done.includes(index)} onChange={() => toggleStep(index)} className="mt-1 h-5 w-5 accent-emerald-600" />
                    <span>
                      <span className="block font-bold">{index + 1}. {step.title}</span>
                      <span className="mt-1 block text-sm leading-6 text-slate-600">{step.detail}</span>
                    </span>
                  </label>
                ))}
              </div>
              {done.length === project.steps.length && (
                <div className="mt-5 rounded-xl bg-emerald-100 p-5 font-bold text-emerald-900">
                  🎉 All milestones completed! Great work.
                </div>
              )}
            </div>

            <div className="overflow-hidden rounded-2xl border border-slate-700 bg-[#111827]">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-700 p-4">
                <div>
                  <h3 className="font-bold text-white">Starter Code</h3>
                  <p className="text-xs text-slate-400">A starting point for your project</p>
                </div>
                <button onClick={copyCode} className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-bold text-white hover:bg-emerald-500">{copied ? "Copied ✓" : "Copy Code"}</button>
              </div>
              <pre className="overflow-x-auto p-5 text-sm leading-7 text-emerald-200"><code>{project.code}</code></pre>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <h3 className="font-black">Portfolio Description</h3>
              <p className="mt-3 leading-7 text-slate-600">{project.portfolio}</p>
              <p className="mt-4 text-xs text-slate-400">Use this as a starting point. Update it to describe what you actually built.</p>
            </div>
          </section>
        </div>

        <p className="mt-8 text-center text-xs text-slate-400">
          CODEVERSE Projects Centre • {saveStatus}
        </p>
      </div>
    </main>
  );
}

