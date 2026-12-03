/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useEffect, useState } from "react";
import Editor from "@monaco-editor/react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";

type Language =
  | "python" | "javascript" | "sql" | "html" | "c"
  | "cpp" | "java" | "react" | "git" | "typescript" | "ml";

const languages: { id: Language; name: string; ext: string }[] = [
  { id: "python", name: "Python", ext: "py" },
  { id: "sql", name: "SQL", ext: "sql" },
  { id: "javascript", name: "JavaScript", ext: "js" },
  { id: "html", name: "HTML & CSS", ext: "html" },
  { id: "c", name: "C", ext: "c" },
  { id: "cpp", name: "C++", ext: "cpp" },
  { id: "java", name: "Java", ext: "java" },
  { id: "react", name: "React", ext: "jsx" },
  { id: "git", name: "Git & GitHub", ext: "txt" },
  { id: "typescript", name: "TypeScript", ext: "ts" },
  { id: "ml", name: "Machine Learning", ext: "py" },
];

const starters: Record<Language, string> = {
  python: 'name = "Developer"\nprint("Hello", name)\nprint("Welcome to Codeverse!")',
  javascript: 'const name = "Developer";\nconsole.log("Hello", name);\nconsole.log("Welcome to Codeverse!");',
  sql: "CREATE TABLE students (id INTEGER, name TEXT, marks INTEGER);\nINSERT INTO students VALUES (1, 'Alex', 90), (2, 'Sam', 80);\nSELECT * FROM students;",
  html: '<!DOCTYPE html>\n<html>\n<head>\n<style>\nbody { font-family: Arial; padding: 30px; background: #eef8f0; }\nh1 { color: #16834b; }\n</style>\n</head>\n<body>\n<h1>Hello Codeverse!</h1>\n<p>Build your first website.</p>\n</body>\n</html>',
  c: '#include <stdio.h>\n\nint main() {\n    printf("Hello, Codeverse!\\n");\n    return 0;\n}',
  cpp: '#include <iostream>\nusing namespace std;\n\nint main() {\n    cout << "Hello, Codeverse!" << endl;\n    return 0;\n}',
  java: 'public class Main {\n    public static void main(String[] args) {\n        System.out.println("Hello, Codeverse!");\n    }\n}',
  react: 'function App() {\n  return (\n    <div style={{padding: 30, fontFamily: "Arial"}}>\n      <h1>Hello Codeverse!</h1>\n      <p>Welcome to React.</p>\n    </div>\n  );\n}\n\nexport default App;',
  git: 'git init\ngit status\ngit add .\ngit commit -m "My first commit"\ngit branch\ngit log',
  typescript: 'const greeting: string = "Hello Codeverse!";\nconst age: number = 20;\n\nconsole.log(greeting);\nconsole.log("Age:", age);',
  ml: 'import numpy as np\n\n# Simple machine learning data example\nfeatures = np.array([[1], [2], [3], [4], [5]])\nlabels = np.array([2, 4, 6, 8, 10])\n\nprint("Features:")\nprint(features)\nprint("Labels:")\nprint(labels)\nprint("Learning environment ready!")'
};


let codeverseJavaReady: Promise<void> | null = null;
let codeversePgReady: Promise<any> | null = null;

async function getCodeversePostgres() {
  if (!codeversePgReady) {
    codeversePgReady = (async () => {
      const { PGlite } = await import("@electric-sql/pglite");
      return await PGlite.create("idb://codeverse-postgres");
    })();
  }

  return await codeversePgReady;
}
let codeverseJavaCompiledSource: string | null = null;

async function ensureCodeverseJava() {
  const w = window as any;

  if (!w.cheerpjInit) {
    await new Promise<void>((resolve, reject) => {
      const script = document.createElement("script");
      script.src = "https://cjrtnc.leaningtech.com/5.0/loader.js";
      script.onload = () => resolve();
      script.onerror = () => reject(new Error("Could not load Java 21 runtime."));
      document.head.appendChild(script);
    });
  }

  if (!codeverseJavaReady) {
    codeverseJavaReady = w.cheerpjInit({
      version: 21,
      status: "none"
    });
  }

  await codeverseJavaReady;
}

export default function Playground() {
  const [language, setLanguage] = useState<Language>("python");
  const [code, setCode] = useState(starters.python);
  const [output, setOutput] = useState("Your output will appear here.");
  const [error, setError] = useState("");
  const [preview, setPreview] = useState(false);
  const [running, setRunning] = useState(false);
  const [projectName, setProjectName] = useState("");
  const [projects, setProjects] = useState<any[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [saveStatus, setSaveStatus] = useState("");
  const [aiAnswer, setAiAnswer] = useState("");
  const [aiLoading, setAiLoading] = useState(false);

  useEffect(() => {
    let active = true;
    async function load() {
      try {
        const supabase = createClient();
        const { data: { user } } = await supabase.auth.getUser();
        if (!user) return;
        const { data, error } = await supabase
          .from("coding_projects")
          .select("*")
          .eq("user_id", user.id)
          .order("updated_at", { ascending: false });
        if (error) throw error;
        if (active) setProjects(data || []);
      } catch (e) {
        console.error(e);
      }
    }
    load();
    return () => { active = false; };
  }, []);

  useEffect(() => {
    if (!selectedId) return;
    const timer = setTimeout(async () => {
      try {
        const supabase = createClient();
        const { data: { user } } = await supabase.auth.getUser();
        if (!user) return;
        const { error } = await supabase.from("coding_projects")
          .update({
            name: projectName.trim() || "Untitled Project",
            language, code, updated_at: new Date().toISOString()
          })
          .eq("id", selectedId).eq("user_id", user.id);
        if (error) throw error;
        setSaveStatus("? Changes saved automatically");
      } catch {
        setSaveStatus("Autosave failed.");
      }
    }, 1500);
    return () => clearTimeout(timer);
  }, [code, language, projectName, selectedId]);

  async function saveProject() {
    try {
      setSaveStatus("Saving...");
      const supabase = createClient();
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error("Please sign in to save projects.");

      const values = {
        name: projectName.trim() || "Untitled Project",
        language, code, updated_at: new Date().toISOString()
      };

      if (selectedId) {
        const { error } = await supabase.from("coding_projects")
          .update(values).eq("id", selectedId).eq("user_id", user.id);
        if (error) throw error;
        setProjects(p => p.map(x => x.id === selectedId ? { ...x, ...values } : x));
      } else {
        const { data, error } = await supabase.from("coding_projects")
          .insert({ ...values, user_id: user.id })
          .select().single();
        if (error) throw error;
        setSelectedId(data.id);
        setProjects(p => [data, ...p]);
      }
      setSaveStatus("? Project saved successfully!");
    } catch (e) {
      setSaveStatus(e instanceof Error ? e.message : "Save failed.");
    }
  }

  async function runCode() {
    setRunning(true);
    setError("");
    setOutput("");
    setPreview(false);

    try {
      if (language === "html" || language === "react") {
        setPreview(true);
        setOutput("Live preview ready.");
        return;
      }

      if (language === "git") {
        const commands = code.split("\n").filter(Boolean);
        const results = commands.map(command => {
          const cmd = command.trim();
          if (cmd === "git init") return "Initialized empty Git repository.";
          if (cmd === "git status") return "On branch main\nNothing committed yet.";
          if (cmd.startsWith("git add")) return "Files staged successfully.";
          if (cmd.startsWith("git commit")) return "[main (root-commit)] Commit created.";
          if (cmd === "git branch") return "* main";
          if (cmd === "git log") return "No commits yet.";
          return `Practice command: ${cmd}`;
        });
        setOutput(results.join("\n\n"));
        return;
      }

      if (language === "python" || language === "ml") {
        const script = document.createElement("script");
        if (!(window as any).loadPyodide) {
          await new Promise<void>((resolve, reject) => {
            script.src = "https://cdn.jsdelivr.net/pyodide/v0.27.7/full/pyodide.js";
            script.onload = () => resolve();
            script.onerror = () => reject(new Error("Could not load Python runtime."));
            document.head.appendChild(script);
          });
        }
        const py = await (window as any).loadPyodide({
          indexURL: "https://cdn.jsdelivr.net/pyodide/v0.27.7/full/"
        });
        if (language === "ml") {
          await py.loadPackage(["numpy"]);
        }
        let result = "";
        py.setStdout({ batched: (text: string) => { result += text + "\n"; } });
        py.setStderr({ batched: (text: string) => { result += text + "\n"; } });
        await py.runPythonAsync(code);
        setOutput(result.trim() || "Executed successfully.");
        return;
      }

      if (language === "javascript") {
        const logs: string[] = [];
        const fakeConsole = {
          log: (...args: unknown[]) => logs.push(args.map(String).join(" ")),
          warn: (...args: unknown[]) => logs.push(args.map(String).join(" ")),
          error: (...args: unknown[]) => logs.push(args.map(String).join(" "))
        };
        const execute = new Function("console", `"use strict"; ${code}`);
        execute(fakeConsole);
        setOutput(logs.join("\n") || "Executed successfully.");
        return;
      }

      if (language === "typescript") {
        const response = await fetch("https://cdn.jsdelivr.net/npm/typescript@5.8.3/lib/typescript.js");
        if (!response.ok) throw new Error("Could not load TypeScript compiler.");
        const source = await response.text();
        const blob = new Blob([source], { type: "text/javascript" });
        const url = URL.createObjectURL(blob);
        const compiler = document.createElement("script");
        compiler.src = url;
        await new Promise<void>((resolve, reject) => {
          compiler.onload = () => resolve();
          compiler.onerror = () => reject(new Error("TypeScript compiler failed to load."));
          document.head.appendChild(compiler);
        });
        const ts = (window as any).ts;
        const js = ts.transpile(code, { target: ts.ScriptTarget.ES2020 });
        const logs: string[] = [];
        new Function("console", js)({
          log: (...args: unknown[]) => logs.push(args.map(String).join(" "))
        });
        setOutput(logs.join("\n") || "TypeScript compiled and executed.");
        URL.revokeObjectURL(url);
        return;
      }

      if (language === "sql") {
        setOutput("Starting PostgreSQL...");

        const db = await getCodeversePostgres();
        const results = await db.exec(code);

        const formattedResults = results
          .map((result: any) => {
            if (result.fields?.length) {
              const columns = result.fields.map(
                (field: any) => field.name
              );

              const rows = result.rows.map((row: any) =>
                columns.map((column: string) =>
                  String(row[column] ?? "NULL")
                ).join(" | ")
              );

              return [columns.join(" | "), ...rows].join("\n");
            }

            return result.command
              ? `${result.command} successful.`
              : "";
          })
          .filter(Boolean);

        setOutput(
          formattedResults.join("\n\n") ||
          "PostgreSQL executed successfully. No rows returned."
        );

        return;
      }
      if (language === "c" || language === "cpp") {
        const worker = new Worker("/clang-worker.js");

        try {
          const result = await new Promise<any>((resolve, reject) => {
            const timer = setTimeout(() => {
              worker.terminate();
              reject(new Error("Compilation timed out."));
            }, 60000);

            worker.onmessage = (event) => {
              clearTimeout(timer);
              resolve(event.data);
            };

            worker.onerror = (event) => {
              clearTimeout(timer);
              reject(new Error(event.message || "Compiler worker failed."));
            };

            worker.postMessage({ language, code });
          });

          if (!result.success) throw new Error(result.errors);
          setOutput(result.output || "Program executed successfully.");
          if (result.errors) setError(result.errors);
        } finally {
          worker.terminate();
        }
        return;
      }

      if (language === "java") {
        const w = window as any;

        setOutput("Starting Java 21 runtime...");

        await ensureCodeverseJava();

        const packageMatch = code.match(/^\s*package\s+([\w.]+)\s*;/m);
        const classMatch = code.match(/\b(?:public\s+)?class\s+([A-Za-z_$][\w$]*)/);

        if (!classMatch) {
          throw new Error("Java class declaration not found.");
        }

        const className = classMatch[1];
        const packageName = packageMatch ? packageMatch[1] : "";
        const mainClass = packageName
          ? packageName + "." + className
          : className;

        const mainPattern = /(\bstatic\s+void\s+main\s*\([^)]*\)\s*\{)/;

        if (!mainPattern.test(code)) {
          throw new Error("A static void main(String[] args) method is required.");
        }

        const outputFile = "/files/codeverse-java-output.txt";

        const instrumentedCode = code.replace(
          mainPattern,
          (signature) => {
            const safeSignature = /\bthrows\b/.test(signature)
              ? signature
              : signature.replace(/\s*\{$/, " throws Exception {");

            return `${safeSignature}
              java.io.PrintStream __codeverseOutput =
                new java.io.PrintStream(
                  new java.io.FileOutputStream("${outputFile}"), true
                );
              System.setOut(__codeverseOutput);
              System.setErr(__codeverseOutput);
            `;
          }
        );

        const javaWasCached = codeverseJavaCompiledSource === instrumentedCode;
        if (!javaWasCached) {
          w.cheerpOSAddStringFile(
            "/str/" + className + ".java",
            instrumentedCode
          );

          setOutput("Compiling Java with javac...");

          const compileExit = await w.cheerpjRunMain(
            "com.sun.tools.javac.Main",
            "",
            "-d",
            "/files/",
            "/str/" + className + ".java"
          );

          if (compileExit !== 0) {
            throw new Error(
              "Java compilation failed. Check the browser console for compiler diagnostics."
            );
          }

          codeverseJavaCompiledSource = instrumentedCode;
        } else {
          setOutput("Using cached Java compilation...");
        }

        setOutput("Compilation successful. Running Java program...");

        const javaExecutionStartedAt = performance.now();
        const runExit = await w.cheerpjRunMain(mainClass, "/files/");
        const javaExecutionMs = Math.round(performance.now() - javaExecutionStartedAt);

        const outputBlob = await w.cjFileBlob(outputFile);
        const javaOutput = await outputBlob.text();

        setOutput(
          (javaOutput || "").trim() ||
          (runExit === 0 ? "Program executed successfully. No output." : "")
          + "`nExecution time: " + javaExecutionMs + " ms"
        );

        if (runExit !== 0) {
          throw new Error("Java program exited with code " + runExit);
        }

        return;
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    } finally {
      setRunning(false);
    }
  }

  async function askAI(mode: "explain" | "debug") {
    setAiLoading(true);
    setAiAnswer("");
    try {
      const response = await fetch("/api/tutor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [{
            role: "user",
            content: `${mode === "explain" ? "Explain" : "Debug"} this ${language} code for a beginner:\n\n${code}\n\nExecution error: ${error}`
          }]
        })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "AI Tutor unavailable.");
      setAiAnswer(data.answer);
    } catch (e) {
      setAiAnswer(e instanceof Error ? e.message : String(e));
    } finally {
      setAiLoading(false);
    }
  }

  const selected = languages.find(x => x.id === language)!;
  const editorLanguage = language === "cpp" ? "cpp" :
    language === "c" ? "c" :
    language === "html" ? "html" :
    language === "react" ? "javascript" :
    language === "ml" ? "python" : language;

  const previewDocument = language === "react"
    ? `<!doctype html><html><head><script src="https://unpkg.com/react@18/umd/react.development.js"></script><script src="https://unpkg.com/react-dom@18/umd/react-dom.development.js"></script><script src="https://unpkg.com/@babel/standalone/babel.min.js"></script></head><body><div id="root"></div><script type="text/babel">${code}\nReactDOM.createRoot(document.getElementById('root')).render(React.createElement(App));</script></body></html>`
    : code;

  return (
    <main className="min-h-screen bg-[#101915] text-slate-200">
      <header className="flex items-center justify-between border-b border-white/10 bg-[#17231d] p-4">
        <Link href="/" className="font-black tracking-widest text-emerald-400">CODEVERSE</Link>
        <span className="text-xs text-slate-400">UNIVERSAL CODE PLAYGROUND</span>
        <Link href="/" className="text-sm hover:text-emerald-400">? Dashboard</Link>
      </header>

      <section className="p-4 md:p-7">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-2xl font-bold">Universal Playground</h1>
            <p className="mt-1 text-sm text-slate-400">Learn, build, experiment and create.</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button onClick={() => { setCode(starters[language]); setError(""); setOutput("Editor reset."); setPreview(false); }}
              className="rounded-lg border border-white/10 px-4 py-2 text-sm">? Reset</button>
            <button onClick={runCode} disabled={running}
              className="rounded-lg bg-emerald-600 px-6 py-2 text-sm font-bold hover:bg-emerald-500 disabled:opacity-50">
              {running ? "Running..." : "? Run Code"}
            </button>
          </div>
        </div>

        <div className="mb-4 grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-11">
          {languages.map(item => (
            <button key={item.id} onClick={() => {
              setLanguage(item.id); setCode(starters[item.id]);
              setOutput("Ready to run " + item.name); setError("");
              setPreview(false); setSelectedId(null); setProjectName("");
              if (item.id === "java") {
                void ensureCodeverseJava().catch(e =>
                  setError(e instanceof Error ? e.message : String(e))
                );
              }
            }}
              className={`rounded-xl px-3 py-3 text-xs font-bold transition ${
                language === item.id ? "bg-emerald-600 text-white" : "border border-white/10 bg-[#17231d] text-slate-400 hover:border-emerald-500"
              }`}>
              {item.name}
            </button>
          ))}
        </div>

        <div className="mb-4 flex flex-wrap gap-2 rounded-xl border border-white/10 bg-[#17231d] p-3">
          <input value={projectName} onChange={e => setProjectName(e.target.value)}
            placeholder="Project name..."
            className="min-w-[150px] flex-1 rounded-lg bg-[#101915] px-3 py-2 text-sm outline-none" />
          <button onClick={saveProject} className="rounded-lg bg-emerald-700 px-4 py-2 text-xs font-bold">?? Save Project</button>
          <button onClick={() => {
            setSelectedId(null); setProjectName(""); setLanguage("python");
            setCode(starters.python); setOutput("New project created.");
          }} className="rounded-lg border border-white/10 px-4 py-2 text-xs">+ New</button>
          <span className="self-center text-xs text-emerald-400">{saveStatus}</span>
        </div>

        <details className="mb-4 rounded-xl border border-white/10 bg-[#17231d] p-4">
          <summary className="cursor-pointer text-sm font-bold">?? My Saved Projects ({projects.length})</summary>
          <div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
            {projects.map(project => (
              <button key={project.id} onClick={() => {
                setSelectedId(project.id); setProjectName(project.name);
                setLanguage(project.language); setCode(project.code);
                setOutput("Project opened."); setError(""); setPreview(false);
              }} className="rounded-lg border border-white/10 p-3 text-left hover:border-emerald-500">
                <span className="block text-sm font-bold">{project.name}</span>
                <span className="text-xs text-emerald-400">{project.language}</span>
              </button>
            ))}
          </div>
        </details>

        <div className="grid gap-4 lg:grid-cols-2">
          <section className="overflow-hidden rounded-xl border border-white/10">
            <div className="flex items-center justify-between bg-[#17231d] px-4 py-3">
              <span className="text-sm font-bold">{selected.ext} · {selected.name}</span>
              <span className="text-xs text-slate-500">Monaco Editor</span>
            </div>
            <Editor height="560px" language={editorLanguage} theme="vs-dark"
              value={code} onChange={v => setCode(v || "")}
              options={{
                minimap: { enabled: false }, fontSize: 14,
                automaticLayout: true, scrollBeyondLastLine: false,
                wordWrap: "on", padding: { top: 16 }
              }} />
            <div className="flex flex-wrap gap-2 border-t border-white/10 bg-[#17231d] p-3">
              <button onClick={() => askAI("explain")} disabled={aiLoading}
                className="rounded-lg bg-blue-500/10 px-3 py-2 text-xs text-blue-300">? Explain with AI</button>
              <button onClick={() => askAI("debug")} disabled={aiLoading}
                className="rounded-lg bg-amber-500/10 px-3 py-2 text-xs text-amber-300">?? Debug with AI</button>
            </div>
          </section>

          <section className="min-h-[560px] overflow-hidden rounded-xl border border-white/10 bg-[#121d17]">
            <div className="flex gap-4 border-b border-white/10 bg-[#17231d] px-4 py-3 text-sm font-bold">
              <span>Output</span><span>Preview</span><span>AI Tutor</span>
            </div>
            {preview ? (
              <iframe title="Code preview" sandbox="allow-scripts"
                srcDoc={previewDocument} className="h-[560px] w-full bg-white" />
            ) : (
              <div className="p-5">
                <pre className="min-h-40 whitespace-pre-wrap break-words font-mono text-sm leading-7 text-emerald-300">{output}</pre>
                {error && <pre className="mt-4 whitespace-pre-wrap text-sm text-red-400">{error}</pre>}
                {aiLoading && <p className="mt-4 text-blue-300">AI Tutor is thinking...</p>}
                {aiAnswer && <div className="mt-4 whitespace-pre-wrap text-sm leading-7 text-slate-200">{aiAnswer}</div>}
                {language === "git" &&
                  <p className="mt-5 text-xs text-amber-300">Git commands are currently a guided practice simulation, not a real system Git repository.</p>}
                {language === "ml" &&
                  <p className="mt-5 text-xs text-slate-400">Python ML starter uses NumPy. Additional libraries can be loaded in Pyodide.</p>}
              </div>
            )}
          </section>
        </div>
      </section>

      <footer className="border-t border-white/10 p-5 text-center text-xs text-slate-500">
        CODEVERSE · Learn by building ??
      </footer>
    </main>
  );
}
