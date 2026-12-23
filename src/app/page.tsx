"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Film,
  Flame,
  Lock,
  ShieldCheck,
  Sparkles,
  Star,
  Users,
  Video,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { COURSE_INFO } from "@/data/course";
import { useAuth } from "@/lib/auth-context";

export default function HomePage() {
  const { user, isEnrolled } = useAuth();
  const [openModule, setOpenModule] = useState<string>("mod-1");

  const enrollHref = user
    ? isEnrolled
      ? "/dashboard"
      : "/checkout"
    : "/auth?next=/checkout";

  return (
    <div className="min-h-screen flex flex-col bg-[#09090B]">
      <Navbar />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden pt-10 pb-16 sm:pt-16 sm:pb-24">
          <div className="pointer-events-none absolute inset-0 -z-10">
            <div className="absolute left-1/2 top-0 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-amber-500/12 blur-[120px]" />
            <div className="absolute right-0 top-1/3 h-[300px] w-[400px] rounded-full bg-orange-600/12 blur-[120px]" />
          </div>

          <div className="mx-auto max-w-6xl px-4 sm:px-6 text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/35 bg-amber-500/10 px-4 py-1.5 text-xs sm:text-sm font-medium text-amber-300 mb-6">
              <Flame className="h-4 w-4 text-amber-400 animate-pulse" />
              <span>
                {COURSE_INFO.instagramHandle} Official • {COURSE_INFO.discountLabel}
              </span>
            </div>

            <h1 className="mx-auto max-w-4xl text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.14]">
              Apne Phone Se{" "}
              <span className="bg-gradient-to-r from-amber-300 via-amber-400 to-orange-500 bg-clip-text text-transparent">
                Viral 2D AI Cartoon
              </span>{" "}
              Emotional Videos Banana Seekho
            </h1>

            <p className="mx-auto mt-5 max-w-2xl text-base sm:text-lg text-zinc-400 leading-relaxed">
              {COURSE_INFO.tagline}
            </p>

            {/* Real Course Banner */}
            <div className="mx-auto mt-8 max-w-4xl overflow-hidden rounded-3xl border border-amber-500/30 bg-zinc-900 shadow-2xl shadow-amber-500/15 transition-transform duration-300 hover:scale-[1.01]">
              <img
                src={COURSE_INFO.bannerImage}
                alt="AI Animation Course Banner by gaon_ghar.ai"
                className="w-full h-auto object-cover"
              />
            </div>

            {/* Trust Stats */}
            <div className="mt-7 flex flex-wrap items-center justify-center gap-4 sm:gap-8 text-xs sm:text-sm text-zinc-300">
              <div className="flex items-center gap-1.5">
                <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                <span className="font-semibold text-white">{COURSE_INFO.rating}/5</span>
                <span className="text-zinc-400">Rating</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Users className="h-4 w-4 text-amber-400" />
                <span className="font-semibold text-white">{COURSE_INFO.studentsCount}</span>
                <span className="text-zinc-400">Enrolled</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Film className="h-4 w-4 text-amber-400" />
                <span>{COURSE_INFO.totalDuration}</span>
              </div>
            </div>

            {/* Primary & Secondary CTAs with Tactile Click Animation */}
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href={enrollHref}
                className="btn-shimmer group w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-2xl bg-gradient-to-r from-amber-400 via-amber-500 to-orange-500 px-9 py-4 text-base sm:text-lg font-extrabold text-zinc-950 shadow-xl shadow-amber-500/30 hover:shadow-amber-500/50 hover:-translate-y-0.5 hover:brightness-110 active:scale-[0.96] transition-all duration-200"
              >
                <span>
                  {isEnrolled
                    ? "Open My Course"
                    : `Buy Course Now — ₹${COURSE_INFO.priceINR}`}
                </span>
                {!isEnrolled && (
                  <span className="text-xs line-through opacity-75 font-semibold">
                    ₹{COURSE_INFO.originalPriceINR}
                  </span>
                )}
                <ArrowRight className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>

              <a
                href={COURSE_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-2xl border border-zinc-700 bg-zinc-900/90 px-7 py-4 text-base font-semibold text-white hover:bg-zinc-800 hover:border-amber-500/40 hover:-translate-y-0.5 active:scale-[0.96] transition-all duration-200"
              >
                <Video className="h-5 w-5 text-amber-400 transition-transform duration-200 group-hover:scale-110" />
                <span>Create This Type Similar Video</span>
              </a>
            </div>

            <p className="mt-4 text-xs text-zinc-500">
              15-Second Email Sign-up • UPI, GPay, PhonePe &amp; Cards Accepted • Instant Access
            </p>
          </div>
        </section>

        {/* 4-Step Workflow */}
        <section id="workflow" className="border-t border-zinc-800/80 bg-zinc-950/60 py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <h2 className="text-2xl sm:text-4xl font-bold text-white">
                Course Mein Aap Kya Seekhenge?
              </h2>
              <p className="mt-3 text-sm sm:text-base text-zinc-400">
                Wahi exact 4-step system jisse {COURSE_INFO.instagramHandle} par 15M se 80M+ Views wali 2D cartoon stories banti hain.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {COURSE_INFO.workflowSteps.map((item) => (
                <div
                  key={item.step}
                  className="rounded-2xl border border-zinc-800 bg-[#121217] p-6 hover:border-amber-500/50 hover:-translate-y-1 transition-all duration-200"
                >
                  <span className="inline-block font-mono text-xs font-bold text-amber-400 bg-amber-500/10 border border-amber-500/20 rounded-lg px-2.5 py-1 mb-4">
                    STEP {item.step}
                  </span>
                  <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
                  <p className="text-sm text-zinc-400 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Curriculum Accordion */}
        <section id="curriculum" className="py-16 sm:py-20 border-t border-zinc-800/80">
          <div className="mx-auto max-w-4xl px-4 sm:px-6">
            <div className="text-center mb-12">
              <h2 className="text-2xl sm:text-4xl font-bold text-white">
                Course Ke Andar Kya Milega? (3 Parts)
              </h2>
              <p className="mt-3 text-sm sm:text-base text-zinc-400">
                {COURSE_INFO.totalDuration} • Step-by-step practical screen recordings
              </p>
            </div>

            <div className="space-y-4">
              {COURSE_INFO.modules.map((mod) => {
                const isOpen = openModule === mod.id;
                return (
                  <div
                    key={mod.id}
                    className="rounded-2xl border border-zinc-800 bg-[#121217] overflow-hidden"
                  >
                    <button
                      onClick={() => setOpenModule(isOpen ? "" : mod.id)}
                      className="w-full flex items-center justify-between px-6 py-5 text-left hover:bg-zinc-900/60 active:scale-[0.99] transition-all cursor-pointer"
                    >
                      <div>
                        <h3 className="text-base sm:text-lg font-bold text-white">
                          {mod.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-zinc-400 mt-0.5">
                          {mod.subtitle}
                        </p>
                      </div>
                      <ChevronDown
                        className={`h-5 w-5 text-zinc-400 transition-transform duration-200 ${
                          isOpen ? "rotate-180 text-amber-400" : ""
                        }`}
                      />
                    </button>

                    {isOpen && (
                      <div className="border-t border-zinc-800/80 divide-y divide-zinc-800/60">
                        {mod.lessons.map((lesson) => (
                          <div
                            key={lesson.id}
                            className="flex items-center justify-between px-6 py-4 gap-4 hover:bg-zinc-900/40 transition-colors"
                          >
                            <div className="flex items-start gap-3">
                              <Lock className="h-4 w-4 text-amber-400 mt-1 shrink-0" />
                              <div>
                                <p className="text-sm font-medium text-zinc-100">
                                  {lesson.title}
                                </p>
                                <p className="text-xs text-zinc-400 mt-0.5">
                                  {lesson.description}
                                </p>
                              </div>
                            </div>
                            <span className="text-xs font-mono text-zinc-500 shrink-0">
                              {lesson.duration}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Pricing Card */}
        <section id="pricing" className="py-16 sm:py-24 border-t border-zinc-800/80 bg-zinc-950/60">
          <div className="mx-auto max-w-xl px-4 sm:px-6">
            <div className="relative rounded-3xl border border-amber-500/40 bg-gradient-to-b from-[#17171D] to-[#101014] p-8 sm:p-10 shadow-2xl shadow-amber-500/15">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/15 border border-amber-500/30 px-3 py-1 text-xs font-semibold text-amber-300 mb-5">
                <Sparkles className="h-3.5 w-3.5" />
                <span>LIMITED TIME OFFER</span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                {COURSE_INFO.title}
              </h2>

              <div className="mt-5 flex items-baseline gap-3">
                <span className="text-5xl font-black text-white">
                  ₹{COURSE_INFO.priceINR}
                </span>
                <span className="text-xl text-zinc-500 line-through">
                  ₹{COURSE_INFO.originalPriceINR}
                </span>
                <span className="rounded-md bg-emerald-500/15 px-2 py-0.5 text-xs font-bold text-emerald-400">
                  BEST DEAL
                </span>
              </div>

              <ul className="mt-7 space-y-3.5">
                {COURSE_INFO.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-zinc-200">
                    <CheckCircle2 className="h-5 w-5 text-amber-400 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <Link
                href={enrollHref}
                className="btn-shimmer group mt-8 w-full inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-amber-400 via-amber-500 to-orange-500 px-6 py-4 text-base font-extrabold text-zinc-950 shadow-xl shadow-amber-500/25 hover:brightness-110 hover:-translate-y-0.5 active:scale-[0.96] transition-all duration-200"
              >
                <span>
                  {isEnrolled
                    ? "Open My Course"
                    : user
                    ? `Pay ₹${COURSE_INFO.priceINR} & Unlock Now`
                    : `Sign Up & Buy Now — ₹${COURSE_INFO.priceINR}`}
                </span>
                <ArrowRight className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>

              <div className="mt-4 flex items-center justify-center gap-2 text-xs text-zinc-400">
                <ShieldCheck className="h-4 w-4 text-emerald-400" />
                <span>Secured by Razorpay • Instant Course Unlock</span>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="py-16 sm:py-20 border-t border-zinc-800/80">
          <div className="mx-auto max-w-3xl px-4 sm:px-6">
            <h2 className="text-2xl sm:text-3xl font-bold text-white text-center mb-10">
              Aksar Puche Jane Wale Sawal (FAQ)
            </h2>
            <div className="space-y-4">
              {COURSE_INFO.faqs.map((faq) => (
                <div
                  key={faq.q}
                  className="rounded-2xl border border-zinc-800 bg-[#121217] p-6 hover:border-zinc-700 transition-colors"
                >
                  <h3 className="text-base font-bold text-white">{faq.q}</h3>
                  <p className="mt-2 text-sm text-zinc-400 leading-relaxed">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-zinc-800/80 py-8 text-center text-xs text-zinc-500">
        <div className="mx-auto max-w-6xl px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© 2026 {COURSE_INFO.brandName}. All rights reserved.</p>
          <div className="flex flex-wrap items-center justify-center gap-5 text-zinc-400">
            <Link href="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-white transition-colors">
              Terms &amp; Conditions
            </Link>
            <Link href="/refund-policy" className="hover:text-white transition-colors">
              Refund Policy
            </Link>
            <Link href="/contact" className="hover:text-white transition-colors">
              Contact Us
            </Link>
          </div>
          <p>Official Course by {COURSE_INFO.instagramHandle}</p>
        </div>
      </footer>
    </div>
  );
}
