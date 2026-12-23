"use client";

import { useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  Download,
  Lock,
  PlayCircle,
  Sparkles,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { COURSE_INFO, Lesson } from "@/data/course";
import { useAuth } from "@/lib/auth-context";

const ALL_LESSONS = COURSE_INFO.modules.flatMap((m) => m.lessons);

export default function DashboardPage() {
  const { user, isEnrolled } = useAuth();
  const [activeLesson, setActiveLesson] = useState<Lesson>(ALL_LESSONS[0]);
  const [completedIds, setCompletedIds] = useState<string[]>([]);

  const canWatch = isEnrolled || Boolean(activeLesson.isFreePreview);

  function toggleComplete(id: string) {
    setCompletedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }

  const progressPct = Math.round(
    (completedIds.length / ALL_LESSONS.length) * 100
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#09090B]">
      <Navbar />

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6">
        {/* Top Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-zinc-800/80">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-amber-400">
              {isEnrolled ? "Full Course Unlocked" : "Course Locked — Purchase Required"}
            </p>
            <h1 className="text-xl sm:text-2xl font-extrabold text-white mt-1">
              {COURSE_INFO.title}
            </h1>
            {user && (
              <p className="text-xs text-zinc-400 mt-1">
                Signed in as: <span className="text-zinc-200 font-medium">{user.email}</span>
              </p>
            )}
          </div>

          <div className="flex items-center gap-4">
            <div className="w-40">
              <div className="flex justify-between text-xs text-zinc-400 mb-1">
                <span>Progress</span>
                <span>{progressPct}%</span>
              </div>
              <div className="h-2 w-full rounded-full bg-zinc-800 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-amber-400 to-orange-500 transition-all"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>

            {!isEnrolled && (
              <Link
                href={user ? "/checkout" : "/auth?next=/checkout"}
                className="btn-shimmer inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-amber-400 to-orange-500 px-4 py-2.5 text-xs sm:text-sm font-bold text-zinc-950 shadow-lg shadow-amber-500/20 hover:brightness-110 active:scale-95 transition-all"
              >
                <Sparkles className="h-4 w-4" />
                <span>Unlock All (₹{COURSE_INFO.priceINR})</span>
              </Link>
            )}
          </div>
        </div>

        {/* Player + Sidebar Grid */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Video Player Area */}
          <div className="lg:col-span-2 space-y-5">
            <div className="aspect-video w-full overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950 relative">
              {canWatch ? (
                activeLesson.videoUrl.startsWith("/api/") ||
                activeLesson.videoUrl.endsWith(".mp4") ? (
                  <video
                    key={activeLesson.id}
                    src={activeLesson.videoUrl}
                    controls
                    controlsList="nodownload"
                    playsInline
                    className="h-full w-full bg-black object-contain"
                  />
                ) : (
                  <iframe
                    key={activeLesson.id}
                    src={activeLesson.videoUrl}
                    title={activeLesson.title}
                    className="h-full w-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                )
              ) : (
                <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center bg-gradient-to-b from-zinc-900/90 to-zinc-950">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-500/15 border border-amber-500/30 text-amber-400 mb-4">
                    <Lock className="h-7 w-7" />
                  </div>
                  <h2 className="text-xl font-bold text-white">
                    Ye Video Locked Hai
                  </h2>
                  <p className="mt-2 max-w-md text-sm text-zinc-400">
                    Teeno complete step-by-step videos unlock karne ke liye course enroll karein. Payment ke turant baad sab chalne lagega.
                  </p>
                  <Link
                    href={user ? "/checkout" : "/auth?next=/checkout"}
                    className="btn-shimmer mt-6 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-amber-400 to-orange-500 px-6 py-3 text-sm font-bold text-zinc-950 shadow-lg shadow-amber-500/20 hover:brightness-110 active:scale-95 transition-all"
                  >
                    <Sparkles className="h-4 w-4" />
                    <span>Unlock Full Course — ₹{COURSE_INFO.priceINR}</span>
                  </Link>
                </div>
              )}
            </div>

            {/* Active Lesson Details */}
            <div className="rounded-2xl border border-zinc-800 bg-[#121217] p-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="text-lg sm:text-xl font-bold text-white">
                    {activeLesson.title}
                  </h2>
                  <p className="mt-1.5 text-sm text-zinc-400">
                    {activeLesson.description}
                  </p>
                </div>
                {canWatch && (
                  <button
                    onClick={() => toggleComplete(activeLesson.id)}
                    className={`shrink-0 inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold border transition-all active:scale-95 cursor-pointer ${
                      completedIds.includes(activeLesson.id)
                        ? "bg-emerald-500/15 border-emerald-500/40 text-emerald-300"
                        : "bg-zinc-900 border-zinc-700 text-zinc-200 hover:bg-zinc-800"
                    }`}
                  >
                    <CheckCircle2 className="h-4 w-4" />
                    <span>
                      {completedIds.includes(activeLesson.id)
                        ? "Completed"
                        : "Mark Complete"}
                    </span>
                  </button>
                )}
              </div>

              {activeLesson.resources && activeLesson.resources.length > 0 && (
                <div className="mt-5 pt-5 border-t border-zinc-800 flex flex-wrap gap-3">
                  {activeLesson.resources.map((res) => (
                    <a
                      key={res.label}
                      href={canWatch ? res.url : "#"}
                      className="inline-flex items-center gap-2 rounded-lg border border-zinc-700 bg-zinc-900 px-3.5 py-2 text-xs font-medium text-zinc-200 hover:bg-zinc-800"
                    >
                      <Download className="h-3.5 w-3.5 text-amber-400" />
                      <span>{res.label}</span>
                    </a>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Curriculum Sidebar */}
          <aside className="rounded-2xl border border-zinc-800 bg-[#121217] p-5 h-fit max-h-[680px] overflow-y-auto space-y-6">
            {COURSE_INFO.modules.map((mod) => (
              <div key={mod.id}>
                <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-400 mb-3">
                  {mod.title}
                </h3>
                <div className="space-y-2">
                  {mod.lessons.map((lesson) => {
                    const isSelected = activeLesson.id === lesson.id;
                    const unlocked = isEnrolled || Boolean(lesson.isFreePreview);
                    const done = completedIds.includes(lesson.id);

                    return (
                      <button
                        key={lesson.id}
                        onClick={() => setActiveLesson(lesson)}
                        className={`w-full flex items-start justify-between gap-3 rounded-xl p-3 text-left transition-all active:scale-[0.98] cursor-pointer border ${
                          isSelected
                            ? "border-amber-500/50 bg-amber-500/10"
                            : "border-transparent hover:bg-zinc-900"
                        }`}
                      >
                        <div className="flex items-start gap-2.5">
                          {done ? (
                            <CheckCircle2 className="h-4 w-4 text-emerald-400 mt-0.5 shrink-0" />
                          ) : unlocked ? (
                            <PlayCircle className="h-4 w-4 text-amber-400 mt-0.5 shrink-0" />
                          ) : (
                            <Lock className="h-4 w-4 text-zinc-500 mt-0.5 shrink-0" />
                          )}
                          <div>
                            <p className="text-xs font-semibold text-zinc-100 leading-snug">
                              {lesson.title}
                            </p>
                            <span className="text-[11px] font-mono text-zinc-500">
                              {lesson.duration}
                            </span>
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </aside>
        </div>
      </main>
    </div>
  );
}
