"use client";

import { useRef, useState } from "react";
import Editor from "@monaco-editor/react";
import Link from "next/link";
import initSqlJs, { type Database } from "sql.js";

type Language = "python" | "javascript" | "sql";

const STARTER_CODE: Record<Language, string> = {
  python: `# Welcome to CODEVERSE!

name = "Developer"
age = 20

print("Hello,", name)
print("Welcome to Python!")
print("Your age is:", age)

# Try changing these values!
`,
  javascript: `// Welcome to CODEVERSE!

const name = "Developer";
const age = 20;

console.log("Hello,", name);
console.log("Welcome to JavaScript!");
console.log("Your age is:", age);

// Try changing these values!
`,
  sql: `-- Welcome to CODEVERSE!

CREATE TABLE IF NOT EXISTS students (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL,
  age INTEGER
);

INSERT INTO students (name, age)
VALUES ('Alex', 21), ('Sam', 22);

SELECT * FROM students;
`
};

const examples: Record<Language, { name: string; code: string }[]> = {
  python: [
    { name: "Hello World", code: 'print("Hello, World!")\nprint("Welcome to CODEVERSE!")' },
    { name: "Variables", code: 'name = "Alex"\nage = 21\nlanguage = "Python"\n\nprint("Name:", name)\nprint("Age:", age)\nprint("Learning:", language)' },
    { name: "Calculator", code: "number1 = 25\nnumber2 = 15\n\nprint(\"Addition:\", number1 + number2)\nprint(\"Subtraction:\", number1 - number2)\nprint(\"Multiplication:\", number1 * number2)\nprint(\"Division:\", number1 / number2)" },
    { name: "Loops", code: 'for number in range(1, 6):\n    print("Number:", number)\n\nprint("Loop completed!")' },
    { name: "Functions", code: 'def greet(name):\n    return "Hello, " + name + "!"\n\nmessage = greet("Developer")\nprint(message)' },
    { name: "Lists", code: 'languages = ["Python", "JavaScript", "Java", "C++"]\n\nfor language in languages:\n    print(language)' }
  ],
  javascript: [
    { name: "Hello World", code: 'console.log("Hello, World!");\nconsole.log("Welcome to CODEVERSE!");' },
    { name: "Variables", code: 'const name = "Alex";\nconst age = 21;\nconst language = "JavaScript";\n\nconsole.log("Name:", name);\nconsole.log("Age:", age);\nconsole.log("Learning:", language);' },
    { name: "Calculator", code: 'const a = 25;\nconst b = 15;\n\nconsole.log("Addition:", a + b);\nconsole.log("Subtraction:", a - b);\nconsole.log("Multiplication:", a * b);\nconsole.log("Division:", a / b);' },
    { name: "Loops", code: 'for (let i = 1; i <= 5; i++) {\n  console.log("Number:", i);\n}\n\nconsole.log("Loop completed!");' },
    { name: "Functions", code: 'function greet(name) {\n  return "Hello, " + name + "!";\n}\n\nconsole.log(greet("Developer"));' },
    { name: "Arrays", code: 'const languages = ["Python", "JavaScript", "Java", "C++"];\n\nlanguages.forEach(language => {\n  console.log(language);\n});' }
  ],
  sql: [
    { name: "Create Table", code: 'CREATE TABLE students (\n  id INTEGER PRIMARY KEY,\n  name TEXT,\n  age INTEGER\n);\n\nINSERT INTO students (name, age)\nVALUES ("Alex", 21), ("Sam", 22);\n\nSELECT * FROM students;' },
    { name: "Select Data", code: 'CREATE TABLE products (id INTEGER, name TEXT, price REAL);\nINSERT INTO products VALUES (1, "Laptop", 50000), (2, "Phone", 20000);\n\nSELECT * FROM products;' },
    { name: "Filter Data", code: 'CREATE TABLE students (name TEXT, marks INTEGER);\nINSERT INTO students VALUES ("Alex", 85), ("Sam", 65), ("Riya", 95);\n\nSELECT * FROM students WHERE marks > 80;' },
    { name: "Sort Data", code: 'CREATE TABLE scores (name TEXT, marks INTEGER);\nINSERT INTO scores VALUES ("Alex", 85), ("Sam", 65), ("Riya", 95);\n\nSELECT * FROM scores ORDER BY marks DESC;' },
    { name: "Count Records", code: 'CREATE TABLE students (name TEXT);\nINSERT INTO students VALUES ("Alex"), ("Sam"), ("Riya");\n\nSELECT COUNT(*) AS total_students FROM students;' }
  ]
};

export default function Playground() {
  const [language, setLanguage] = useState<Language>("python");
  const [code, setCode] = useState(STARTER_CODE.python);
  const [output, setOutput] = useState("Your program output will appear here.");
  const [error, setError] = useState("");
  const [aiAnswer, setAiAnswer] = useState("");
  const [aiError, setAiError] = useState("");
  const [aiLoading, setAiLoading] = useState(false);
  const [loading, setLoading] = useState(false);
  const [running, setRunning] = useState(false);
  const [runtimeReady, setRuntimeReady] = useState(false);
  const [activeTab, setActiveTab] = useState("output");
  const [selectedExample, setSelectedExample] = useState("Custom");

  const pyodideRef = useRef<PyodideRuntime | null>(null);
  const sqlRef = useRef<Database | null>(null);
  const pythonLoadingRef = useRef<Promise<PyodideRuntime> | null>(null);

  async function initializePython(): Promise<PyodideRuntime> {
    if (pyodideRef.current) return pyodideRef.current;
    if (pythonLoadingRef.current) return pythonLoadingRef.current;

    setLoading(true);

    const promise = (async () => {
      if (!window.loadPyodide) {
        let script = document.querySelector<HTMLScriptElement>(
          'script[data-codeverse-pyodide="true"]'
        );

        if (!script) {
          script = document.createElement("script");
          script.src = "https://cdn.jsdelivr.net/pyodide/v0.27.7/full/pyodide.js";
          script.async = true;
          script.dataset.codeversePyodide = "true";
          document.body.appendChild(script);
        }

        await new Promise<void>((resolve, reject) => {
          if (window.loadPyodide) {
            resolve();
            return;
          }

          script!.addEventListener("load", () => resolve(), { once: true });
          script!.addEventListener(
            "error",
            () => reject(new Error("Could not download Python. Check your internet connection.")),
            { once: true }
          );
        });
      }

      if (!window.loadPyodide) {
        throw new Error("Python runtime failed to initialize.");
      }

      const pyodide = await window.loadPyodide({
        indexURL: "https://cdn.jsdelivr.net/pyodide/v0.27.7/full/"
      });

      pyodideRef.current = pyodide;
      setRuntimeReady(true);
      return pyodide;
    })();

    pythonLoadingRef.current = promise;

    try {
      return await promise;
    } finally {
      pythonLoadingRef.current = null;
      setLoading(false);
    }
  }

  async function runPython() {
    const pyodide = await initializePython();
    let capturedOutput = "";

    pyodide.setStdout({
      batched: (text: string) => {
        capturedOutput += text + "\n";
      }
    });

    pyodide.setStderr({
      batched: (text: string) => {
        capturedOutput += text + "\n";
      }
    });

    await pyodide.runPythonAsync(code);

    setOutput(
      capturedOutput.trimEnd() ||
      "Program executed successfully. No output was produced."
    );
  }

  async function runJavaScript() {
    const workerCode = `
self.onmessage = async (event) => {
  const format = value => {
    if (typeof value === "string") return value;
    try { return JSON.stringify(value, null, 2) ?? String(value); }
    catch { return String(value); }
  };

  const logs = [];
  const capture = (...args) => logs.push(args.map(format).join(" "));
  const fakeConsole = {
    log: capture,
    info: capture,
    warn: capture,
    error: capture,
    table: capture
  };

  try {
    const execute = new Function(
      "console",
      "return (async () => {\\n" + event.data.code + "\\n})()"
    );

    await execute(fakeConsole);

    self.postMessage({
      output: logs.join("\\n") || "Program executed successfully. No output was produced."
    });
  } catch (error) {
    self.postMessage({
      error: error && error.stack ? error.stack : String(error)
    });
  }
};
`;

    const blob = new Blob([workerCode], { type: "application/javascript" });
    const workerUrl = URL.createObjectURL(blob);
    const worker = new Worker(workerUrl);

    try {
      const result = await new Promise<{ output?: string; error?: string }>((resolve, reject) => {
        const timeout = window.setTimeout(() => {
          worker.terminate();
          reject(new Error("Execution stopped: your program took too long (8 seconds)."));
        }, 8000);

        worker.onmessage = event => {
          window.clearTimeout(timeout);
          resolve(event.data);
        };

        worker.onerror = event => {
          window.clearTimeout(timeout);
          reject(new Error(event.message || "JavaScript execution failed."));
        };

        worker.postMessage({ code });
      });

      if (result.error) throw new Error(result.error);
      setOutput(result.output || "Program executed successfully.");
    } finally {
      worker.terminate();
      URL.revokeObjectURL(workerUrl);
    }
  }

  async function runSQL() {
    if (!sqlRef.current) {
      const SQL = await initSqlJs({
        locateFile: () => "/sql-wasm.wasm"
      });

      sqlRef.current = new SQL.Database();
    }

    const results = sqlRef.current.exec(code);

    if (results.length === 0) {
      setOutput("SQL executed successfully. No rows were returned.");
      return;
    }

    const formatted = results.map((result, index) => {
      const heading = "Result " + (index + 1);
      const header = result.columns.join(" | ");
      const separator = result.columns.map(() => "---").join(" | ");
      const rows = result.values.map(row =>
        row.map(value => value === null ? "NULL" : String(value)).join(" | ")
      );

      return [heading, header, separator, ...rows].join("\n");
    });

    setOutput(formatted.join("\n\n"));
  }

  async function runCode() {
    if (!code.trim()) {
      setError("Write some code before running.");
      setActiveTab("errors");
      return;
    }

    setRunning(true);
    setError("");
    setOutput("");
    setActiveTab("output");

    try {
      if (language === "python") await runPython();
      if (language === "javascript") await runJavaScript();
      if (language === "sql") await runSQL();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : String(err));
      setActiveTab("errors");
    } finally {
      setRunning(false);
    }
  }

  function resetCode() {
    setCode(STARTER_CODE[language]);
    setOutput("Editor reset. Ready for your next experiment.");
    setError("");
    setAiAnswer("");
    setAiError("");
    setSelectedExample("Custom");

    if (language === "sql" && sqlRef.current) {
      sqlRef.current.close();
      sqlRef.current = null;
    }
  }

  function changeLanguage(nextLanguage: Language) {
    setLanguage(nextLanguage);
    setCode(STARTER_CODE[nextLanguage]);
    setOutput("Ready to run your " + nextLanguage + " program.");
    setError("");
    setAiAnswer("");
    setAiError("");
    setSelectedExample("Custom");
    setActiveTab("output");
  }

  function loadExample(example: { name: string; code: string }) {
    setCode(example.code);
    setSelectedExample(example.name);
    setOutput("Example loaded. Press Run Code to execute it.");
    setError("");
    setActiveTab("output");
  }

  async function askAI(mode: "explain" | "debug") {
    if (!code.trim()) {
      setAiError("Write some code first.");
      setActiveTab("ai");
      return;
    }

    setAiLoading(true);
    setAiError("");
    setAiAnswer("");
    setActiveTab("ai");

    const prompt = mode === "explain"
      ? "Explain this " + language + " code to a complete beginner. Explain what each important part does, step by step, and give a simple example if useful.\n\nCODE:\n" + code
      : "Debug this " + language + " code. Identify errors, explain their causes in beginner-friendly English, and show corrected code. If an execution error occurred, consider it too.\n\nEXECUTION ERROR:\n" + (error || "No execution error supplied.") + "\n\nCODE:\n" + code;

    try {
      const response = await fetch("/api/tutor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [{ role: "user", content: prompt.slice(0, 9500) }]
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "AI Tutor could not respond.");
      }

      setAiAnswer(data.answer || "No answer was returned.");
    } catch (err: unknown) {
      setAiError(err instanceof Error ? err.message : String(err));
    } finally {
      setAiLoading(false);
    }
  }

  const languageExamples = examples[language];

  return (
    <main className="flex min-h-screen flex-col bg-[#101915] text-slate-200">
      <header className="flex items-center justify-between border-b border-white/10 bg-[#17231d] px-4 py-4 md:px-7">
        <div className="flex items-center gap-3">
          <Link href="/" className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-600 font-bold text-white">
            C
          </Link>
          <div>
            <h1 className="font-extrabold tracking-wide">CODEVERSE</h1>
            <p className="text-[10px] tracking-[2px] text-slate-400">CODE PLAYGROUND</p>
          </div>
        </div>

        <div className="hidden items-center gap-2 text-xs text-slate-400 sm:flex">
          <span className={`h-2 w-2 rounded-full ${language === "python" ? runtimeReady ? "bg-emerald-400" : "bg-amber-400" : "bg-emerald-400"}`} />
          {language === "python"
            ? runtimeReady ? "Python Runtime Ready" : "Python Runtime Loads on Run"
            : language === "sql" ? "SQL Browser Runtime" : "JavaScript Web Worker"}
        </div>

        <Link href="/" className="rounded-xl border border-white/10 px-4 py-2 text-xs font-semibold hover:bg-white/5">
          ← Dashboard
        </Link>
      </header>

      <section className="border-b border-white/10 bg-[#17231d] px-4 py-5 md:px-7">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-emerald-400">
              Development Workspace
            </p>
            <h2 className="mt-1 text-2xl font-bold">Code Playground</h2>
            <p className="mt-1 text-xs text-slate-400">
              Write code, run programs and learn with your AI Tutor.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              onClick={resetCode}
              disabled={running || loading}
              className="rounded-xl border border-white/10 px-4 py-3 text-xs font-semibold hover:bg-white/5 disabled:opacity-40"
            >
              ↺ Reset
            </button>

            <button
              onClick={() => runCode()}
              disabled={running || loading}
              className="rounded-xl bg-emerald-600 px-6 py-3 text-xs font-bold text-white shadow-lg transition hover:bg-emerald-500 disabled:opacity-50"
            >
              {loading ? "Loading Python..." : running ? "Running..." : "▶ Run Code"}
            </button>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          {(["python", "javascript", "sql"] as Language[]).map(item => (
            <button
              key={item}
              onClick={() => changeLanguage(item)}
              disabled={running || aiLoading}
              className={`rounded-xl px-5 py-3 text-xs font-bold capitalize transition ${
                language === item
                  ? "bg-emerald-600 text-white"
                  : "border border-white/10 bg-white/5 text-slate-400 hover:bg-white/10"
              }`}
            >
              {item === "javascript" ? "JavaScript" : item.toUpperCase()}
            </button>
          ))}
        </div>
      </section>

      <section className="flex flex-wrap items-center gap-2 border-b border-white/10 bg-[#142019] px-4 py-3 md:px-7">
        <span className="mr-2 text-xs font-semibold text-slate-400">Examples:</span>
        {languageExamples.map(example => (
          <button
            key={example.name}
            onClick={() => loadExample(example)}
            className={`rounded-lg px-3 py-2 text-xs transition ${
              selectedExample === example.name
                ? "bg-emerald-600/20 text-emerald-300"
                : "bg-white/5 text-slate-400 hover:bg-white/10"
            }`}
          >
            {example.name}
          </button>
        ))}
      </section>

      <section className="grid min-h-[680px] flex-1 lg:grid-cols-[1fr_390px]">
        <div className="flex min-w-0 flex-col border-b border-white/10 lg:border-b-0 lg:border-r">
          <div className="flex items-center justify-between border-b border-white/10 bg-[#17231d] px-5 py-3">
            <div className="flex items-center gap-2 text-xs">
              <span className="text-blue-400">◆</span>
              <span className="font-semibold">
                {language === "python" ? "main.py" : language === "javascript" ? "main.js" : "main.sql"}
              </span>
              <span className="text-slate-500">• {language.toUpperCase()}</span>
            </div>
            <span className="text-[10px] text-slate-500">UTF-8</span>
          </div>

          <div className="min-h-[420px] flex-1 bg-[#101915]">
            <Editor
              height="100%"
              language={language}
              theme="vs-dark"
              value={code}
              onChange={value => {
                setCode(value || "");
                setSelectedExample("Custom");
              }}
              options={{
                minimap: { enabled: false },
                fontSize: 14,
                fontFamily: "Consolas, monospace",
                lineNumbers: "on",
                automaticLayout: true,
                scrollBeyondLastLine: false,
                tabSize: language === "python" ? 4 : 2,
                insertSpaces: true,
                wordWrap: "on",
                padding: { top: 20 },
                suggestOnTriggerCharacters: true,
                quickSuggestions: true
              }}
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-[#17231d] px-5 py-3">
            <span className="text-[10px] text-slate-500">
              {language.toUpperCase()} · Browser execution · {code.split("\n").length} lines
            </span>

            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => askAI("explain")}
                disabled={aiLoading || running}
                className="rounded-lg border border-blue-400/20 bg-blue-500/10 px-3 py-2 text-xs font-semibold text-blue-300 hover:bg-blue-500/20 disabled:opacity-40"
              >
                ✨ Explain with AI
              </button>
              <button
                onClick={() => askAI("debug")}
                disabled={aiLoading || running}
                className="rounded-lg border border-amber-400/20 bg-amber-500/10 px-3 py-2 text-xs font-semibold text-amber-300 hover:bg-amber-500/20 disabled:opacity-40"
              >
                🛠 Debug with AI
              </button>
            </div>
          </div>
        </div>

        <aside className="flex min-w-0 flex-col bg-[#121d17]">
          <div className="flex border-b border-white/10">
            {[
              { id: "output", label: "▣ Output" },
              { id: "errors", label: "⚠ Errors" },
              { id: "ai", label: "✨ AI Tutor" }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 border-b-2 px-2 py-4 text-xs font-bold ${
                  activeTab === tab.id
                    ? tab.id === "errors"
                      ? "border-red-400 text-red-400"
                      : "border-emerald-500 text-emerald-400"
                    : "border-transparent text-slate-500"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="flex-1 overflow-auto p-5">
            {activeTab === "output" && (
              <>
                <div className="mb-5 flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-widest text-slate-400">Console Output</span>
                  <button onClick={() => setOutput("")} className="text-xs text-slate-500 hover:text-white">
                    Clear
                  </button>
                </div>
                <div className="rounded-xl border border-white/5 bg-[#0c1410] p-4">
                  <pre className="whitespace-pre-wrap break-words font-mono text-sm leading-7 text-emerald-300">
                    {output}
                  </pre>
                </div>
                {language === "python" && runtimeReady && (
                  <p className="mt-4 text-xs text-emerald-500">● Python runtime initialized</p>
                )}
              </>
            )}

            {activeTab === "errors" && (
              <>
                <span className="text-xs font-bold uppercase tracking-widest text-slate-400">Execution Errors</span>
                <div className="mt-5 rounded-xl border border-red-500/10 bg-[#0c1410] p-4">
                  <pre className="whitespace-pre-wrap break-words font-mono text-xs leading-6 text-red-300">
                    {error || "No errors detected."}
                  </pre>
                </div>
                {error && (
                  <button
                    onClick={() => askAI("debug")}
                    disabled={aiLoading}
                    className="mt-4 rounded-lg bg-amber-500/10 px-4 py-3 text-xs font-bold text-amber-300 hover:bg-amber-500/20 disabled:opacity-40"
                  >
                    🛠 Ask AI to fix this error
                  </button>
                )}
              </>
            )}

            {activeTab === "ai" && (
              <>
                <span className="text-xs font-bold uppercase tracking-widest text-slate-400">Codeverse AI Assistant</span>
                <div className="mt-5 rounded-xl border border-blue-400/10 bg-[#0c1410] p-4">
                  {aiLoading ? (
                    <p className="text-sm text-blue-300">AI Tutor is analysing your code...</p>
                  ) : aiError ? (
                    <p className="whitespace-pre-wrap text-sm leading-7 text-red-300">{aiError}</p>
                  ) : aiAnswer ? (
                    <div className="whitespace-pre-wrap break-words text-sm leading-7 text-slate-200">
                      {aiAnswer}
                    </div>
                  ) : (
                    <p className="text-sm leading-7 text-slate-400">
                      Select Explain with AI to understand your code, or Debug with AI to find and fix programming mistakes.
                    </p>
                  )}
                </div>
              </>
            )}
          </div>

          <div className="border-t border-white/10 p-5">
            <p className="text-xs font-bold text-slate-300">💡 Learning tip</p>
            <p className="mt-2 text-xs leading-6 text-slate-500">
              Experiment with the code, run it, and observe the results. If you get stuck, ask your AI Tutor to explain the code or help you debug it.
            </p>
          </div>
        </aside>
      </section>

      <footer className="border-t border-white/10 bg-[#17231d] px-5 py-4 text-center text-xs text-slate-500">
        CODEVERSE · Your personal coding workspace · Learn by building 🌱
      </footer>
    </main>
  );
}

