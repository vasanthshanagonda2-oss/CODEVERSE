"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";

type ProgressRow = {
  course_id: string;
  completed_lessons: string[];
  total_lessons: number;
  completed_challenges: number[];
  challenge_points: number;
};

export default function AchievementsPage() {
  const [lessons, setLessons] = useState(0);
  const [challenges, setChallenges] = useState(0);
  const [points, setPoints] = useState(0);
  const [projects, setProjects] = useState(0);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  useEffect(() => {
    async function loadAchievements() {
      const supabase = createClient();

      const { data: { user }, error: authError } =
        await supabase.auth.getUser();

      if (authError || !user) {
        setMessage("Sign in to view your achievements.");
        setLoading(false);
        return;
      }

      const { data, error } = await supabase
        .from("learning_progress")
        .select("course_id, completed_lessons, total_lessons, completed_challenges, challenge_points")
        .eq("user_id", user.id);

      if (error) {
        setMessage("We couldn't load your achievements. Please try again.");
        setLoading(false);
        return;
      }

      const rows = (data || []) as ProgressRow[];

      setLessons(
        rows.reduce((total, row) => total + (row.completed_lessons?.length || 0), 0)
      );

      setChallenges(
        rows.reduce((total, row) => total + (row.completed_challenges?.length || 0), 0)
      );

      setPoints(
        rows.reduce((total, row) => total + (row.challenge_points || 0), 0)
      );

      const { data: projectRows, error: projectError } = await supabase
        .from("project_progress")
        .select("project_id, completed_steps")
        .eq("user_id", user.id);

      if (projectError) {
        setMessage("Project achievements could not be loaded.");
      } else {
        setProjects(
          (projectRows || []).filter(
            (row) => (row.completed_steps?.length || 0) >= 5
          ).length
        );
      }

      setLoading(false);
    }

    loadAchievements();
  }, []);

  const achievements = [
    {
      icon: "🌱",
      title: "First Steps",
      description: "Complete your first lesson.",
      unlocked: lessons >= 1,
    },
    {
      icon: "📚",
      title: "Knowledge Seeker",
      description: "Complete five lessons.",
      unlocked: lessons >= 5,
    },
    {
      icon: "🎯",
      title: "Challenge Accepted",
      description: "Solve your first coding challenge.",
      unlocked: challenges >= 1,
    },
    {
      icon: "⭐",
      title: "Rising Star",
      description: "Earn 10 challenge points.",
      unlocked: points >= 10,
    },
    {
      icon: "🔥",
      title: "Problem Solver",
      description: "Solve five coding challenges.",
      unlocked: challenges >= 5,
    },
    {
      icon: "🏆",
      title: "Dedicated Learner",
      description: "Complete ten lessons.",
      unlocked: lessons >= 10,
    },
    {
      icon: "🚀",
      title: "Project Pioneer",
      description: "Complete all five milestones in your first project.",
      unlocked: projects >= 1,
    },
    {
      icon: "🏗️",
      title: "Master Builder",
      description: "Complete all five milestones in three projects.",
      unlocked: projects >= 3,
    },
  ];

  const unlocked = achievements.filter((item) => item.unlocked).length;

  return (
    <main className="min-h-screen bg-[#f7f8f3] px-5 py-8 text-slate-800 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-6xl">
        <Link
          href="/"
          className="text-sm font-semibold text-emerald-700 hover:text-emerald-900"
        >
          ← Back to dashboard
        </Link>

        <section className="mt-8 rounded-3xl bg-gradient-to-br from-emerald-800 to-emerald-600 p-8 text-white sm:p-10">
          <p className="text-sm font-semibold tracking-widest text-emerald-100">
            CODEVERSE · YOUR JOURNEY
          </p>
          <h1 className="mt-4 text-3xl font-bold sm:text-4xl">
            Your achievements 🏆
          </h1>
          <p className="mt-3 max-w-xl text-emerald-50">
            Every lesson completed and every problem solved is a step forward.
            Celebrate how far you&apos;ve come.
          </p>

          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3">
            <div className="rounded-2xl bg-white/10 p-5">
              <p className="text-3xl font-bold">{loading ? "—" : unlocked}</p>
              <p className="mt-1 text-sm text-emerald-100">Badges unlocked</p>
            </div>
            <div className="rounded-2xl bg-white/10 p-5">
              <p className="text-3xl font-bold">{loading ? "—" : lessons}</p>
              <p className="mt-1 text-sm text-emerald-100">Lessons completed</p>
            </div>
            <div className="col-span-2 rounded-2xl bg-white/10 p-5 sm:col-span-1">
              <p className="text-3xl font-bold">{loading ? "—" : points}</p>
              <p className="mt-1 text-sm text-emerald-100">Challenge points</p>
            </div>
          </div>
        </section>

        <section className="mt-10">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-sm font-semibold text-emerald-700">YOUR REWARDS</p>
              <h2 className="mt-1 text-2xl font-bold">Achievement collection</h2>
              <p className="mt-2 text-sm text-slate-500">
                Unlock badges by learning, practising and building.
              </p>
            </div>
            <p className="rounded-full bg-emerald-100 px-4 py-2 text-sm font-semibold text-emerald-800">
              {loading ? "Loading..." : `${unlocked} / ${achievements.length} unlocked`}
            </p>
          </div>

          {message && (
            <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 p-5 text-amber-800">
              {message}
            </div>
          )}

          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {achievements.map((item) => (
              <article
                key={item.title}
                className={`rounded-3xl border p-6 transition ${
                  item.unlocked
                    ? "border-emerald-200 bg-white shadow-sm"
                    : "border-slate-200 bg-slate-100/70"
                }`}
              >
                <div className="flex items-start justify-between">
                  <span className={`text-4xl ${item.unlocked ? "" : "grayscale opacity-40"}`}>
                    {item.icon}
                  </span>
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-bold ${
                      item.unlocked
                        ? "bg-emerald-100 text-emerald-800"
                        : "bg-slate-200 text-slate-500"
                    }`}
                  >
                    {loading ? "..." : item.unlocked ? "UNLOCKED" : "LOCKED"}
                  </span>
                </div>
                <h3 className="mt-5 text-lg font-bold">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-500">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-10 rounded-3xl border border-emerald-100 bg-white p-7">
          <h2 className="text-xl font-bold">Keep your momentum going 🌱</h2>
          <p className="mt-2 text-sm text-slate-500">
            Your next achievement is waiting. Continue learning and take on another challenge.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link
              href="/learn/python"
              className="rounded-xl bg-emerald-700 px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-800"
            >
              Continue learning →
            </Link>
            <Link
              href="/challenges"
              className="rounded-xl border border-emerald-200 px-5 py-3 text-sm font-semibold text-emerald-800 hover:bg-emerald-50"
            >
              Practise challenges →
            </Link>
          </div>
        </section>

        <footer className="mt-12 pb-6 text-center text-sm text-slate-400">
          CODEVERSE · Learn. Build. Grow.
        </footer>
      </div>
    </main>
  );
}

