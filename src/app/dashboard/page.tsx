/* eslint-disable @typescript-eslint/no-unused-vars */
import Link from "next/link";
import { Suspense } from "react";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import {
  BookOpen,
  BrainCircuit,
  Code2,
  Trophy,
  Rocket,
  ArrowRight,
  LogOut,
  GraduationCap,
  Sparkles,
  BookMarked,
  Target,
} from "lucide-react";

import { createClient } from "@/lib/supabase/server";
import { signOut } from "../auth-actions";

async function DashboardContent() {
  await connection();

  const supabase = await createClient();

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    redirect("/login");
  }

  const { data: profile, error: profileError } = await supabase
    .from("profiles")
    .select("full_name, created_at")
    .eq("id", user.id)
    .single();

  const { data: progressRows, error: progressError } = await supabase
    .from("learning_progress")
    .select("course_id, completed_lessons, total_lessons, completed_challenges, challenge_points, updated_at")
    .eq("user_id", user.id);

  const { data: projectRows } = await supabase
    .from("project_progress")
    .select("project_id, completed_steps")
    .eq("user_id", user.id);

  const projectsCompleted = (projectRows || []).filter(
    (row) => (row.completed_steps?.length || 0) >= 5
  ).length;

  const completedLessons = (progressRows || []).reduce(
    (total, row) => total + (row.completed_lessons?.length || 0),
    0
  );

  const coursesStarted = (progressRows || []).filter(
    (row) => (row.completed_lessons?.length || 0) > 0
  ).length;

  const challengesCompleted = (progressRows || []).reduce(
    (total, row) => total + (row.completed_challenges?.length || 0),
    0
  );

  const challengePoints = (progressRows || []).reduce(
    (total, row) => total + (row.challenge_points || 0),
    0
  );

  const totalLessons = (progressRows || []).reduce(
    (total, row) => total + row.total_lessons,
    0
  );

  const overallProgress =
    totalLessons > 0
      ? Math.round((completedLessons / totalLessons) * 100)
      : 0;

  const pythonProgress = (progressRows || []).find(
    (row) => row.course_id === "python"
  );

  const pythonCompleted = pythonProgress?.completed_lessons?.length || 0;
  const pythonTotal = pythonProgress?.total_lessons || 5;

  const pythonPercentage = Math.min(
    100,
    Math.round((pythonCompleted / pythonTotal) * 100)
  );

  const name =
    profile?.full_name ||
    user.user_metadata?.full_name ||
    user.email?.split("@")[0] ||
    "Learner";

  const features = [
    {
      title: "Learning Centre",
      description: "Explore programming courses and learn new skills.",
      href: "/learn",
      icon: BookOpen,
      color: "blue",
      label: "Explore courses",
    },
    {
      title: "Code Playground",
      description: "Write, experiment and run your own code.",
      href: "/playground",
      icon: Code2,
      color: "purple",
      label: "Start coding",
    },
    {
      title: "Daily Challenges",
      description: "Improve your problem-solving abilities.",
      href: "/challenges",
      icon: Trophy,
      color: "amber",
      label: "Take a challenge",
    },
    {
      title: "Real-World Projects",
      description: "Build practical applications and gain experience.",
      href: "/projects",
      icon: Rocket,
      color: "emerald",
      label: "Build projects",
    },
    {
      title: "AI Coding Tutor",
      description: "Get friendly, step-by-step help with programming and debugging.",
      href: "/tutor",
      icon: BrainCircuit,
      color: "emerald",
      label: "Ask your tutor",
    },
  ];

  return (
    <main className="min-h-screen bg-[#f5f8f5] px-4 py-7 sm:px-6 sm:py-10">
      <div className="mx-auto max-w-6xl">

        <header className="flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/"
            className="group flex items-center gap-2 text-2xl font-black tracking-tight text-emerald-700"
          >
            <GraduationCap className="h-8 w-8 transition-transform duration-300 group-hover:-rotate-12 group-hover:scale-110" />
            CODEVERSE
          </Link>

          <form action={signOut}>
            <button className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition-all duration-300 hover:border-red-200 hover:bg-red-50 hover:text-red-600">
              <LogOut size={17} />
              Sign out
            </button>
          </form>
        </header>

        <section className="dashboard-hero relative mt-10 overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-700 via-emerald-700 to-teal-800 p-7 text-white shadow-xl shadow-emerald-900/10 sm:p-12">

          <div className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full bg-white/10 blur-3xl" />

          <div className="relative z-10">
            <div className="flex items-center gap-2 text-sm font-semibold tracking-widest text-emerald-100">
              <Sparkles size={17} />
              YOUR PERSONAL LEARNING SPACE
            </div>

            <h1 className="mt-5 text-3xl font-bold sm:text-5xl">
              Welcome, {name}!
            </h1>

            <p className="mt-4 max-w-xl text-sm leading-7 text-emerald-50 sm:text-base">
              Learn programming, practise your skills and build real-world projects.
              Your next achievement starts here.
            </p>
          </div>

          <Code2 className="pointer-events-none absolute bottom-5 right-7 h-28 w-28 text-white/10 sm:h-40 sm:w-40" />
        </section>

        <section className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">

          {[
            {
              title: "Completed lessons",
              value: completedLessons,
              description: "Lessons completed across your courses",
              icon: BookMarked,
            },
            {
              title: "Courses started",
              value: coursesStarted,
              description: "Courses with completed lessons",
              icon: GraduationCap,
            },
            {
              title: "Challenge points",
              value: challengePoints,
              description: "Points earned from coding challenges",
              icon: Sparkles,
            },
            {
              title: "Projects completed",
              value: projectsCompleted,
              description: "Projects with all five milestones finished",
              icon: Rocket,
            },
            {
              title: "Challenges completed",
              value: challengesCompleted,
              description: "Coding challenges you have passed",
              icon: Trophy,
            },
            {
              title: "Challenge points",
              value: challengePoints,
              description: "Points earned from coding challenges",
              icon: Sparkles,
            },
          ].map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="dashboard-stat rounded-2xl border border-emerald-100 bg-white p-6 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium text-slate-500">
                    {item.title}
                  </p>

                  <div className="rounded-xl bg-emerald-50 p-3 text-emerald-700">
                    <Icon size={22} />
                  </div>
                </div>

                <p className="mt-4 text-3xl font-extrabold text-emerald-700">
                  {item.value}
                </p>

                <p className="mt-2 text-xs text-slate-400">
                  {item.description}
                </p>
              </div>
            );
          })}

        </section>

        <section className="dashboard-progress mt-7 rounded-3xl border border-emerald-100 bg-white p-6 shadow-sm sm:p-8">

          <div className="flex flex-wrap items-center justify-between gap-4">

            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-emerald-700">
                Your learning journey
              </p>

              <h2 className="mt-3 text-2xl font-bold text-slate-900">
                Python Programming
              </h2>

              <p className="mt-2 text-sm text-slate-500">
                {pythonCompleted} of {pythonTotal} preview lessons completed
              </p>
            </div>

            <div className="text-4xl font-black text-emerald-700">
              {pythonPercentage}%
            </div>

          </div>

          <div
            className="mt-6 h-3 overflow-hidden rounded-full bg-emerald-100"
            role="progressbar"
            aria-label="Python learning progress"
            aria-valuenow={pythonPercentage}
            aria-valuemin={0}
            aria-valuemax={100}
          >
            <div
              className="progress-fill h-full rounded-full bg-gradient-to-r from-emerald-500 to-teal-500"
              style={{ width: `${pythonPercentage}%` }}
            />
          </div>

          <Link
            href="/learn/python"
            className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-emerald-700 transition-all hover:gap-3 hover:text-emerald-900"
          >
            Continue learning
            <ArrowRight size={18} />
          </Link>

        </section>

        {(profileError || progressError) && (
          <p className="mt-5 rounded-xl bg-amber-50 p-4 text-sm text-amber-800">
            Your account is active, but some account information could not be loaded.
          </p>
        )}

        <section className="mt-10">

          <div className="mb-6">
            <p className="text-xs font-bold uppercase tracking-widest text-emerald-700">
              Explore Codeverse
            </p>

            <h2 className="mt-2 text-2xl font-bold text-slate-900">
              Your learning toolkit
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              Everything you need to become a confident programmer.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">

            {features.map((item) => {
              const Icon = item.icon;

              return (
                <Link
                  key={item.title}
                  href={item.href}
                  className={`feature-card group rounded-3xl border border-emerald-100 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-emerald-900/10 sm:p-8`}
                >

                  <div className={`feature-icon feature-${item.color} inline-flex rounded-2xl p-4 transition-all duration-300 group-hover:scale-110 group-hover:rotate-3`}>
                    <Icon size={32} strokeWidth={1.8} />
                  </div>

                  <h3 className="mt-6 text-xl font-bold text-slate-900 transition-colors group-hover:text-emerald-700">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-slate-500">
                    {item.description}
                  </p>

                  <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-emerald-700 transition-all duration-300 group-hover:gap-3">
                    {item.label}
                    <ArrowRight size={17} />
                  </span>

                </Link>
              );
            })}

          </div>
        </section>

        <section className="mt-10 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-emerald-50 p-3 text-emerald-700">
              <GraduationCap size={24} />
            </div>

            <div>
              <h2 className="font-bold text-slate-800">
                Learner account
              </h2>

              <p className="mt-1 break-all text-sm text-slate-500">
                {user.email}
              </p>
            </div>
          </div>

          <p className="mt-4 text-xs text-slate-400">
            Member since: {profile?.created_at
              ? new Date(profile.created_at).toLocaleDateString()
              : "Recently joined"}
          </p>

        </section>

        <footer className="mt-10 border-t border-emerald-100 py-6 text-center text-xs text-slate-400">
          Made for curious minds. Built for limitless possibilities.
        </footer>

      </div>
    </main>
  );
}

export default function DashboardPage() {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen bg-[#f5f8f5] p-6 sm:p-10">
          <div className="mx-auto max-w-6xl animate-pulse rounded-3xl bg-white p-8 text-emerald-700">
            Loading your learning dashboard...
          </div>
        </main>
      }
    >
      <DashboardContent />
    </Suspense>
  );
}

