"use client";

import { useState } from "react";
import Link from "next/link";

const questionBank: Record<string, {
  question: string;
  options: string[];
  answer: number;
  explanation: string;
}[]> = {
  Python: [
    {
      question: "Which keyword is used to define a function in Python?",
      options: ["function", "define", "def", "fun"],
      answer: 2,
      explanation: "Python uses the def keyword to define a function.",
    },
    {
      question: "What is the output of print(2 ** 3)?",
      options: ["6", "8", "9", "5"],
      answer: 1,
      explanation: "The ** operator performs exponentiation. 2 to the power of 3 is 8.",
    },
    {
      question: "Which data type stores True or False?",
      options: ["int", "str", "float", "bool"],
      answer: 3,
      explanation: "The bool type represents Boolean values: True and False.",
    },
    {
      question: "Which method adds an item to the end of a Python list?",
      options: ["add()", "append()", "insertEnd()", "push()"],
      answer: 1,
      explanation: "The append() method adds an item to the end of a list.",
    },
    {
      question: "Which symbol starts a comment in Python?",
      options: ["//", "/*", "#", "--"],
      answer: 2,
      explanation: "A hash symbol (#) starts a single-line Python comment.",
    },
  ],
  JavaScript: [
    {
      question: "Which keyword declares a block-scoped variable that can be reassigned?",
      options: ["var", "let", "const", "static"],
      answer: 1,
      explanation: "let declares a block-scoped variable that can be reassigned.",
    },
    {
      question: "Which operator checks strict equality?",
      options: ["=", "==", "===", "!="],
      answer: 2,
      explanation: "=== compares both value and type without type coercion.",
    },
    {
      question: "Which method converts JSON text into a JavaScript object?",
      options: ["JSON.parse()", "JSON.stringify()", "JSON.convert()", "Object.json()"],
      answer: 0,
      explanation: "JSON.parse() converts JSON text into a JavaScript value.",
    },
  ],
  Java: [
    {
      question: "Which method is the usual entry point of a Java application?",
      options: ["start()", "run()", "main()", "init()"],
      answer: 2,
      explanation: "The main method is the standard entry point for a Java application.",
    },
    {
      question: "Which keyword creates an object in Java?",
      options: ["this", "new", "class", "make"],
      answer: 1,
      explanation: "The new keyword creates an object and invokes its constructor.",
    },
    {
      question: "Which type stores a whole number?",
      options: ["int", "String", "boolean", "double"],
      answer: 0,
      explanation: "int is a primitive Java type for integer values.",
    },
  ],
  "C++": [
    {
      question: "Which header provides std::cout?",
      options: ["<stdio.h>", "<string>", "<iostream>", "<math.h>"],
      answer: 2,
      explanation: "The iostream header provides standard input and output streams.",
    },
    {
      question: "Which operator accesses a member through a pointer?",
      options: [".", "::", "->", "&"],
      answer: 2,
      explanation: "The arrow operator (->) accesses members through a pointer.",
    },
    {
      question: "Which function is the usual entry point of a C++ program?",
      options: ["start()", "main()", "run()", "init()"],
      answer: 1,
      explanation: "Execution of a standard C++ program begins in main().",
    },
  ],
  SQL: [
    {
      question: "Which SQL command retrieves data?",
      options: ["GET", "OPEN", "SELECT", "FETCH ALL"],
      answer: 2,
      explanation: "SELECT retrieves data from one or more database tables.",
    },
    {
      question: "Which clause filters rows?",
      options: ["ORDER BY", "WHERE", "GROUP BY", "JOIN"],
      answer: 1,
      explanation: "WHERE filters rows according to a specified condition.",
    },
    {
      question: "Which command adds a new row to a table?",
      options: ["UPDATE", "ALTER", "INSERT INTO", "CREATE"],
      answer: 2,
      explanation: "INSERT INTO adds new records to a database table.",
    },
  ],
};

export default function InterviewPage() {
  const [language, setLanguage] = useState("Python");
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState(false);
  const [finished, setFinished] = useState(false);

  const questions = questionBank[language];
  const question = questions[current];

  function chooseLanguage(name: string) {
    setLanguage(name);
    setCurrent(0);
    setSelected(null);
    setScore(0);
    setAnswered(false);
    setFinished(false);
  }

  function checkAnswer() {
    if (selected === null || answered) return;
    if (selected === question.answer) setScore((value) => value + 1);
    setAnswered(true);
  }

  function nextQuestion() {
    if (current + 1 >= questions.length) {
      setFinished(true);
      return;
    }
    setCurrent((value) => value + 1);
    setSelected(null);
    setAnswered(false);
  }

  function restart() {
    setCurrent(0);
    setSelected(null);
    setScore(0);
    setAnswered(false);
    setFinished(false);
  }

  return (
    <main className="min-h-screen bg-[#f7f8f3] px-5 py-8 text-slate-800 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-5xl">
        <Link href="/" className="text-sm font-semibold text-emerald-700">
          ← Back to dashboard
        </Link>

        <section className="mt-8 rounded-3xl bg-gradient-to-br from-emerald-950 to-emerald-700 p-8 text-white sm:p-10">
          <p className="text-sm font-bold tracking-widest text-emerald-200">
            CODEVERSE · INTERVIEW PREPARATION
          </p>
          <h1 className="mt-4 text-3xl font-bold sm:text-4xl">
            Prepare with confidence. 🎯
          </h1>
          <p className="mt-4 max-w-2xl leading-7 text-emerald-50">
            Practise programming interview questions, understand the answers
            and strengthen your technical foundations one question at a time.
          </p>
        </section>

        <section className="mt-10">
          <h2 className="text-2xl font-bold">Choose your subject</h2>
          <p className="mt-2 text-sm text-slate-500">
            Select a programming language to begin practising.
          </p>

          <div className="mt-5 flex flex-wrap gap-3">
            {Object.keys(questionBank).map((name) => (
              <button
                key={name}
                onClick={() => chooseLanguage(name)}
                className={`rounded-xl px-5 py-3 text-sm font-semibold transition ${
                  language === name
                    ? "bg-emerald-700 text-white"
                    : "border border-slate-200 bg-white text-slate-700 hover:border-emerald-400"
                }`}
              >
                {name}
              </button>
            ))}
          </div>
        </section>

        <section className="mt-8 rounded-3xl border border-slate-100 bg-white p-6 shadow-sm sm:p-9">
          {finished ? (
            <div className="py-8 text-center">
              <div className="text-6xl">🏆</div>
              <h2 className="mt-5 text-3xl font-bold">Practice completed!</h2>
              <p className="mt-3 text-slate-500">
                You scored {score} out of {questions.length} in {language}.
              </p>
              <p className="mt-2 text-lg font-bold text-emerald-700">
                {Math.round((score / questions.length) * 100)}% accuracy
              </p>
              <button
                onClick={restart}
                className="mt-7 rounded-xl bg-emerald-700 px-6 py-3 font-semibold text-white hover:bg-emerald-800"
              >
                Practise again
              </button>
            </div>
          ) : (
            <>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="text-sm font-bold text-emerald-700">
                  {language.toUpperCase()} · QUESTION {current + 1}
                </span>
                <span className="text-sm font-semibold text-slate-500">
                  Score: {score}
                </span>
              </div>

              <div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-100">
                <div
                  className="h-full rounded-full bg-emerald-600 transition-all"
                  style={{ width: `${((current + 1) / questions.length) * 100}%` }}
                />
              </div>

              <h2 className="mt-8 text-xl font-bold leading-8 sm:text-2xl">
                {question.question}
              </h2>

              <div className="mt-6 space-y-3">
                {question.options.map((option, index) => {
                  const correct = answered && index === question.answer;
                  const wrong = answered && selected === index && index !== question.answer;

                  return (
                    <button
                      key={option}
                      disabled={answered}
                      onClick={() => setSelected(index)}
                      className={`flex w-full items-center gap-4 rounded-2xl border p-4 text-left transition ${
                        correct
                          ? "border-emerald-500 bg-emerald-50 text-emerald-900"
                          : wrong
                            ? "border-red-300 bg-red-50 text-red-800"
                            : selected === index
                              ? "border-emerald-500 bg-emerald-50"
                              : "border-slate-200 hover:border-emerald-300"
                      }`}
                    >
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-sm font-bold">
                        {String.fromCharCode(65 + index)}
                      </span>
                      <span className="font-medium">{option}</span>
                      {correct && <span className="ml-auto">✓</span>}
                      {wrong && <span className="ml-auto">✕</span>}
                    </button>
                  );
                })}
              </div>

              {answered && (
                <div className="mt-6 rounded-2xl bg-emerald-50 p-5">
                  <p className="font-bold text-emerald-900">
                    {selected === question.answer ? "Correct! 🎉" : "Not quite. Keep learning!"}
                  </p>
                  <p className="mt-2 text-sm leading-6 text-emerald-800">
                    {question.explanation}
                  </p>
                </div>
              )}

              <div className="mt-7 flex flex-wrap gap-3">
                {!answered ? (
                  <button
                    onClick={checkAnswer}
                    disabled={selected === null}
                    className="rounded-xl bg-emerald-700 px-6 py-3 font-semibold text-white hover:bg-emerald-800 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    Check answer
                  </button>
                ) : (
                  <button
                    onClick={nextQuestion}
                    className="rounded-xl bg-emerald-700 px-6 py-3 font-semibold text-white hover:bg-emerald-800"
                  >
                    {current + 1 === questions.length ? "See results" : "Next question →"}
                  </button>
                )}
              </div>
            </>
          )}
        </section>

        <section className="mt-8 rounded-2xl border border-emerald-100 bg-emerald-50 p-6">
          <h3 className="font-bold text-emerald-900">Interview tip 💡</h3>
          <p className="mt-2 text-sm leading-6 text-emerald-800">
            Don&apos;t just memorise answers. Understand why they work, practise
            writing code yourself and learn to explain your thinking clearly.
          </p>
        </section>

        <footer className="mt-12 pb-6 text-center text-sm text-slate-400">
          CODEVERSE · Learn. Build. Grow.
        </footer>
      </div>
    </main>
  );
}

