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
    <div className="min-h-screen flex flex-col bg-[#FDF6EC] text-[#231914]">
      <Navbar />

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6">
        {/* Top Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#E7D8C3]">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#D94E28]">
              {isEnrolled ? "पूरा कोर्स अनलॉक है" : "कोर्स लॉक है (Purchase Required)"}
            </p>
            <h1 className="text-xl sm:text-2xl font-extrabold text-[#231914] mt-1">
              {COURSE_INFO.title}
            </h1>
            {user && (
              <p className="text-xs text-[#6B5647] mt-1">
                अकाउंट: <span className="font-semibold text-[#231914]">{user.email}</span>
              </p>
            )}
          </div>

          <div className="flex items-center gap-4">
            <div className="w-40">
              <div className="flex justify-between text-xs text-[#5C493B] mb-1">
                <span>प्रगति (Progress)</span>
                <span>{progressPct}%</span>
              </div>
              <div className="h-2 w-full rounded-full bg-[#E7D8C3] overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-[#E59A1A] to-[#D94E28] transition-all"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>

            {!isEnrolled && (
              <Link
                href={user ? "/checkout" : "/auth?next=/checkout"}
                className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#E59A1A] to-[#D94E28] px-4 py-2.5 text-xs sm:text-sm font-bold text-white shadow-md shadow-orange-600/20 hover:brightness-105"
              >
                <Sparkles className="h-4 w-4" />
                <span>कोर्स खोलें (₹{COURSE_INFO.priceINR})</span>
              </Link>
            )}
          </div>
        </div>

        {/* Player + Sidebar Grid */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Video Player Area */}
          <div className="lg:col-span-2 space-y-5">
            <div className="aspect-video w-full overflow-hidden rounded-2xl border-2 border-[#E7D8C3] bg-[#231914] relative shadow-lg">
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
                <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center bg-gradient-to-b from-[#FAF0E1] to-[#F3E2C7]">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white border border-[#E59A1A]/50 text-[#D94E28] mb-4 shadow-sm">
                    <Lock className="h-7 w-7" />
                  </div>
                  <h2 className="text-xl font-extrabold text-[#231914]">
                    यह वीडियो लॉक है
                  </h2>
                  <p className="mt-2 max-w-md text-sm text-[#5C493B]">
                    तीनों पूरे प्रैक्टिकल वीडियो पार्ट्स देखने के लिए कृपया कोर्स में जुड़ें। पेमेंट के तुरंत बाद सारे वीडियो खुल जाएंगे।
                  </p>
                  <Link
                    href={user ? "/checkout" : "/auth?next=/checkout"}
                    className="mt-6 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#E59A1A] to-[#D94E28] px-6 py-3 text-sm font-bold text-white shadow-lg shadow-orange-600/25 hover:brightness-105"
                  >
                    <Sparkles className="h-4 w-4" />
                    <span>पूरा कोर्स खोलें — ₹{COURSE_INFO.priceINR}</span>
                  </Link>
                </div>
              )}
            </div>

            {/* Active Lesson Details */}
            <div className="rounded-2xl border border-[#E7D8C3] bg-white p-6 shadow-xs">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="text-lg sm:text-xl font-bold text-[#231914]">
                    {activeLesson.title}
                  </h2>
                  <p className="mt-1.5 text-sm text-[#5C493B]">
                    {activeLesson.description}
                  </p>
                </div>
                {canWatch && (
                  <button
                    onClick={() => toggleComplete(activeLesson.id)}
                    className={`shrink-0 inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold border transition-colors cursor-pointer ${
                      completedIds.includes(activeLesson.id)
                        ? "bg-[#E8F5ED] border-[#2B7A4B]/40 text-[#2B7A4B]"
                        : "bg-[#FAF0E1] border-[#E7D8C3] text-[#231914] hover:bg-[#F3E2C7]"
                    }`}
                  >
                    <CheckCircle2 className="h-4 w-4" />
                    <span>
                      {completedIds.includes(activeLesson.id)
                        ? "पूरा हुआ (Completed)"
                        : "पूरा मार्क करें"}
                    </span>
                  </button>
                )}
              </div>

              {activeLesson.resources && activeLesson.resources.length > 0 && (
                <div className="mt-5 pt-5 border-t border-[#E7D8C3] flex flex-wrap gap-3">
                  {activeLesson.resources.map((res) => (
                    <a
                      key={res.label}
                      href={canWatch ? res.url : "#"}
                      className="inline-flex items-center gap-2 rounded-lg border border-[#E7D8C3] bg-[#FDF6EC] px-3.5 py-2 text-xs font-semibold text-[#231914] hover:bg-[#FAF0E1]"
                    >
                      <Download className="h-3.5 w-3.5 text-[#D94E28]" />
                      <span>{res.label}</span>
                    </a>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Curriculum Sidebar */}
          <aside className="rounded-2xl border border-[#E7D8C3] bg-white p-5 h-fit max-h-[680px] overflow-y-auto space-y-6 shadow-xs">
            {COURSE_INFO.modules.map((mod) => (
              <div key={mod.id}>
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#6B5647] mb-3">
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
                        className={`w-full flex items-start justify-between gap-3 rounded-xl p-3 text-left transition-all cursor-pointer border ${
                          isSelected
                            ? "border-[#D94E28]/50 bg-[#FFF5E1]"
                            : "border-transparent hover:bg-[#FAF0E1]"
                        }`}
                      >
                        <div className="flex items-start gap-2.5">
                          {done ? (
                            <CheckCircle2 className="h-4 w-4 text-[#2B7A4B] mt-0.5 shrink-0" />
                          ) : unlocked ? (
                            <PlayCircle className="h-4 w-4 text-[#D94E28] mt-0.5 shrink-0" />
                          ) : (
                            <Lock className="h-4 w-4 text-[#8A7566] mt-0.5 shrink-0" />
                          )}
                          <div>
                            <p className="text-xs font-bold text-[#231914] leading-snug">
                              {lesson.title}
                            </p>
                            <span className="text-[11px] font-mono text-[#6B5647]">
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
