"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Bot, Send, Sparkles, User, Loader2 } from "lucide-react";

type Message = {
  role: "user" | "assistant";
  content: string;
};

const suggestions = [
  "Teach me Python from the beginning",
  "Explain loops with simple examples",
  "Help me debug my code",
  "What is the difference between SQL and Python?",
];

export default function TutorPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function sendMessage(event?: FormEvent, prompt?: string) {
    event?.preventDefault();

    const text = (prompt ?? input).trim();
    if (!text || loading) return;

    const updatedMessages: Message[] = [
      ...messages,
      { role: "user", content: text },
    ];

    setMessages(updatedMessages);
    setInput("");
    setError("");
    setLoading(true);

    try {
      const response = await fetch("/api/tutor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: updatedMessages }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Unable to contact the AI Tutor.");
      }

      setMessages([
        ...updatedMessages,
        { role: "assistant", content: data.answer },
      ]);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#f5f8f5] px-4 py-6 sm:px-6">
      <div className="mx-auto flex min-h-[90vh] max-w-5xl flex-col">
        <header className="mb-6 flex items-center justify-between">
          <Link href="/dashboard" className="flex items-center gap-2 font-semibold text-emerald-700 hover:text-emerald-900">
            <ArrowLeft size={19} /> Dashboard
          </Link>
          <span className="text-sm font-bold tracking-wider text-emerald-800">CODEVERSE</span>
        </header>

        <section className="mb-6 rounded-3xl bg-gradient-to-br from-emerald-700 to-teal-800 p-6 text-white shadow-lg sm:p-8">
          <div className="flex items-center gap-3">
            <div className="rounded-2xl bg-white/15 p-3">
              <Sparkles size={27} />
            </div>
            <div>
              <p className="text-sm font-medium text-emerald-100">YOUR PERSONAL PROGRAMMING GUIDE</p>
              <h1 className="text-2xl font-bold sm:text-3xl">AI Coding Tutor</h1>
            </div>
          </div>
          <p className="mt-4 max-w-2xl text-sm leading-6 text-emerald-50 sm:text-base">
            Learn programming step by step. Ask questions, understand code,
            solve errors and build your skills with your personal AI tutor.
          </p>
        </section>

        <section className="flex flex-1 flex-col overflow-hidden rounded-3xl border border-emerald-100 bg-white shadow-sm">
          <div className="flex items-center gap-3 border-b border-slate-100 p-4">
            <div className="rounded-xl bg-emerald-100 p-2 text-emerald-700">
              <Bot size={22} />
            </div>
            <div>
              <h2 className="font-bold text-slate-900">Codeverse Tutor</h2>
              <p className="text-xs text-emerald-700">Ready to help you learn</p>
            </div>
          </div>

          <div className="flex-1 space-y-5 overflow-y-auto p-4 sm:p-6">
            {messages.length === 0 && (
              <div className="mx-auto max-w-xl py-8 text-center">
                <div className="mx-auto mb-4 w-fit rounded-2xl bg-emerald-50 p-4 text-emerald-700">
                  <Bot size={35} />
                </div>
                <h2 className="text-xl font-bold text-slate-900">What would you like to learn?</h2>
                <p className="mt-2 text-sm text-slate-500">
                  Ask anything about programming. We will learn one step at a time.
                </p>
                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  {suggestions.map((suggestion) => (
                    <button
                      key={suggestion}
                      onClick={() => sendMessage(undefined, suggestion)}
                      className="rounded-2xl border border-emerald-100 p-4 text-left text-sm font-medium text-slate-700 transition hover:border-emerald-400 hover:bg-emerald-50"
                    >
                      {suggestion}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {messages.map((message, index) => (
              <div key={index} className={`flex gap-3 ${message.role === "user" ? "justify-end" : "justify-start"}`}>
                {message.role === "assistant" && (
                  <div className="h-fit rounded-xl bg-emerald-100 p-2 text-emerald-700">
                    <Bot size={19} />
                  </div>
                )}
                <div className={`max-w-[85%] whitespace-pre-wrap break-words rounded-2xl px-4 py-3 text-sm leading-7 ${message.role === "user" ? "bg-emerald-700 text-white" : "bg-slate-100 text-slate-800"}`}>
                  {message.content}
                </div>
                {message.role === "user" && (
                  <div className="h-fit rounded-xl bg-slate-100 p-2 text-slate-600">
                    <User size={19} />
                  </div>
                )}
              </div>
            ))}

            {loading && (
              <div className="flex items-center gap-3 text-sm text-slate-500">
                <Loader2 size={19} className="animate-spin text-emerald-700" />
                Your tutor is thinking...
              </div>
            )}

            {error && (
              <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm text-red-700">
                {error}
              </p>
            )}
          </div>

          <form onSubmit={sendMessage} className="border-t border-slate-100 p-3 sm:p-4">
            <div className="flex items-end gap-2 rounded-2xl border border-slate-200 bg-slate-50 p-2 focus-within:border-emerald-400">
              <textarea
                value={input}
                onChange={(event) => setInput(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" && !event.shiftKey) {
                    event.preventDefault();
                    void sendMessage();
                  }
                }}
                placeholder="Ask your programming question..."
                rows={2}
                maxLength={5000}
                className="max-h-36 min-h-12 flex-1 resize-y bg-transparent px-2 py-2 text-sm text-slate-800 outline-none placeholder:text-slate-400"
              />
              <button
                type="submit"
                disabled={!input.trim() || loading}
                aria-label="Send message"
                className="rounded-xl bg-emerald-700 p-3 text-white transition hover:bg-emerald-800 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Send size={19} />
              </button>
            </div>
            <p className="mt-2 text-center text-xs text-slate-400">
              AI can make mistakes. Check important code before using it.
            </p>
          </form>
        </section>
      </div>
    </main>
  );
}
