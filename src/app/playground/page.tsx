"use client";

import { useRef, useState } from "react";
import Editor from "@monaco-editor/react";
import Link from "next/link";

const STARTER_CODE = `# Welcome to CODEVERSE!

name = "Developer"
age = 20

print("Hello,", name)
print("Welcome to Python!")
print("Your age is:", age)

# Try changing these values!
`;

const examples = [
  {
    name: "Hello World",
    code: `print("Hello, World!")\nprint("Welcome to CODEVERSE!")`
  },
  {
    name: "Variables",
    code: `name = "Alex"\nage = 21\nlanguage = "Python"\n\nprint("Name:", name)\nprint("Age:", age)\nprint("Learning:", language)`
  },
  {
    name: "Calculator",
    code: `number1 = 25\nnumber2 = 15\n\nprint("Addition:", number1 + number2)\nprint("Subtraction:", number1 - number2)\nprint("Multiplication:", number1 * number2)\nprint("Division:", number1 / number2)`
  },
  {
    name: "Loops",
    code: `for number in range(1, 6):\n    print("Number:", number)\n\nprint("Loop completed!")`
  },
  {
    name: "Functions",
    code: `def greet(name):\n    return "Hello, " + name + "!"\n\nmessage = greet("Developer")\nprint(message)`
  },
  {
    name: "Lists",
    code: `languages = ["Python", "JavaScript", "Java", "C++"]\n\nfor language in languages:\n    print(language)`
  }
];

export default function Playground() {
  const [code, setCode] = useState(STARTER_CODE);
  const [output, setOutput] = useState("Your program output will appear here.");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [running, setRunning] = useState(false);
  const [runtimeReady, setRuntimeReady] = useState(false);
  const [activeTab, setActiveTab] = useState("output");
  const [selectedExample, setSelectedExample] = useState("Custom");
  const pyodideRef = useRef<PyodideRuntime | null>(null);

  async function initializePython() {
    if (pyodideRef.current) return pyodideRef.current;

    setLoading(true);

    try {
      if (!window.loadPyodide) {
        const script = document.createElement("script");
        script.src = "https://cdn.jsdelivr.net/pyodide/v0.27.7/full/pyodide.js";
        script.async = true;

        document.body.appendChild(script);

        await new Promise<void>((resolve, reject) => {
          script.onload = () => resolve();
          script.onerror = () => reject(new Error("Could not download Python runtime. Check your internet connection."));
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

    } finally {
      setLoading(false);
    }
  }

  async function runCode() {
    if (!code.trim()) {
      setError("Write some Python code before running.");
      setActiveTab("errors");
      return;
    }

    setRunning(true);
    setError("");
    setOutput("");
    setActiveTab("output");

    try {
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

      setOutput(capturedOutput.trimEnd() || "Program executed successfully. No output was produced.");

    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : String(err));
      setActiveTab("errors");
    } finally {
      setRunning(false);
    }
  }

  function resetCode() {
    setCode(STARTER_CODE);
    setOutput("Editor reset. Ready for your next experiment.");
    setError("");
    setSelectedExample("Custom");
  }

  function loadExample(example: typeof examples[number]) {
    setCode(example.code);
    setSelectedExample(example.name);
    setOutput("Example loaded. Press Run Code to execute it.");
    setError("");
  }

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
          <span className={`h-2 w-2 rounded-full ${runtimeReady ? "bg-emerald-400" : "bg-amber-400"}`} />
          {runtimeReady ? "Python Runtime Ready" : "Python Runtime Not Loaded"}
        </div>

        <Link href="/" className="rounded-xl border border-white/10 px-4 py-2 text-xs font-semibold hover:bg-white/5">
          ← Dashboard
        </Link>

      </header>

      <section className="border-b border-white/10 bg-[#17231d] px-4 py-4 md:px-7">

        <div className="flex flex-wrap items-center justify-between gap-4">

          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-emerald-400">
              Development Workspace
            </p>
            <h2 className="mt-1 text-xl font-bold">Python Playground</h2>
            <p className="mt-1 text-xs text-slate-400">
              Write code. Experiment. Learn by doing.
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
              onClick={runCode}
              disabled={running || loading}
              className="rounded-xl bg-emerald-600 px-6 py-3 text-xs font-bold text-white shadow-lg shadow-emerald-950/30 transition hover:bg-emerald-500 disabled:opacity-50"
            >
              {loading ? "Loading Python..." : running ? "Running..." : "▶ Run Code"}
            </button>

          </div>

        </div>

      </section>

      <section className="flex flex-wrap items-center gap-2 border-b border-white/10 bg-[#142019] px-4 py-3 md:px-7">

        <span className="mr-2 text-xs font-semibold text-slate-400">Examples:</span>

        {examples.map(example => (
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

      <section className="grid min-h-[650px] flex-1 lg:grid-cols-[1fr_390px]">

        <div className="flex min-w-0 flex-col border-b border-white/10 lg:border-b-0 lg:border-r">

          <div className="flex items-center justify-between border-b border-white/10 bg-[#17231d] px-5 py-3">
            <div className="flex items-center gap-2 text-xs">
              <span className="text-blue-400">◆</span>
              <span className="font-semibold">main.py</span>
              <span className="text-slate-500">• Python</span>
            </div>
            <span className="text-[10px] text-slate-500">UTF-8</span>
          </div>

          <div className="min-h-[420px] flex-1 bg-[#101915]">
            <Editor
              height="100%"
              language="python"
              theme="vs-dark"
              value={code}
              onChange={(value) => {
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
                tabSize: 4,
                insertSpaces: true,
                wordWrap: "on",
                padding: { top: 20 },
                suggestOnTriggerCharacters: true,
                quickSuggestions: true,
              }}
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 bg-[#17231d] px-5 py-3 text-[10px] text-slate-500">
            <span>Python 3 · Browser execution</span>
            <span>{code.split("\n").length} lines</span>
          </div>

        </div>

        <aside className="flex min-w-0 flex-col bg-[#121d17]">

          <div className="flex border-b border-white/10">
            <button
              onClick={() => setActiveTab("output")}
              className={`flex-1 border-b-2 px-4 py-4 text-xs font-bold ${
                activeTab === "output" ? "border-emerald-500 text-emerald-400" : "border-transparent text-slate-500"
              }`}
            >
              ▣ Output
            </button>

            <button
              onClick={() => setActiveTab("errors")}
              className={`flex-1 border-b-2 px-4 py-4 text-xs font-bold ${
                activeTab === "errors" ? "border-red-400 text-red-400" : "border-transparent text-slate-500"
              }`}
            >
              ⚠ Errors
            </button>
          </div>

          <div className="flex-1 overflow-auto p-5">

            {activeTab === "output" ? (
              <>
                <div className="mb-5 flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-widest text-slate-400">Console Output</span>
                  <button
                    onClick={() => setOutput("")}
                    className="text-xs text-slate-500 hover:text-white"
                  >
                    Clear
                  </button>
                </div>

                <div className="rounded-xl border border-white/5 bg-[#0c1410] p-4">
                  <pre className="whitespace-pre-wrap break-words font-mono text-sm leading-7 text-emerald-300">
                    {output}
                  </pre>
                </div>

                {runtimeReady && (
                  <p className="mt-4 text-xs text-emerald-500">
                    ● Python runtime initialized
                  </p>
                )}
              </>
            ) : (
              <>
                <span className="text-xs font-bold uppercase tracking-widest text-slate-400">Execution Errors</span>

                <div className="mt-5 rounded-xl border border-red-500/10 bg-[#0c1410] p-4">
                  <pre className="whitespace-pre-wrap break-words font-mono text-xs leading-6 text-red-300">
                    {error || "No errors detected."}
                  </pre>
                </div>
              </>
            )}

          </div>

          <div className="border-t border-white/10 p-5">
            <p className="text-xs font-bold text-slate-300">💡 Learning tip</p>
            <p className="mt-2 text-xs leading-6 text-slate-500">
              Change the values in your program, run it again and observe how the output changes. Experimentation is one of the best ways to learn programming.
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




