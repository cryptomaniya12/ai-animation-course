"use client";

import Link from "next/link";
import { Clapperboard, LogOut, PlayCircle, Sparkles, User } from "lucide-react";
import { useAuth } from "@/lib/auth-context";
import { COURSE_INFO } from "@/data/course";

export function Navbar() {
  const { user, isEnrolled, signOut, isDemoMode } = useAuth();

  return (
    <header className="sticky top-0 z-50 border-b border-zinc-800/80 bg-[#09090B]/85 backdrop-blur-xl">
      {isDemoMode && (
        <div className="bg-amber-500/10 border-b border-amber-500/20 px-4 py-1.5 text-center text-xs text-amber-300">
          <span className="font-semibold">Demo Mode Active:</span> Add Supabase &amp; Razorpay keys in{" "}
          <code className="rounded bg-amber-500/20 px-1.5 py-0.5 font-mono text-[11px]">
            .env.local
          </code>{" "}
          for live mode.
        </div>
      )}
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-amber-400 to-orange-600 text-zinc-950 shadow-lg shadow-amber-500/20 transition-transform duration-200 group-hover:scale-105 group-active:scale-95">
            <Clapperboard className="h-5 w-5" />
          </div>
          <div>
            <span className="text-base font-bold tracking-tight text-white">
              {COURSE_INFO.brandName}
            </span>
            <span className="hidden sm:inline-block ml-2 rounded-full bg-zinc-800 px-2.5 py-0.5 text-[10px] font-medium text-amber-400 border border-zinc-700">
              {COURSE_INFO.instagramHandle}
            </span>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-zinc-400">
          <a href="#workflow" className="hover:text-white transition-colors">
            Kya Seekhoge
          </a>
          <a href="#curriculum" className="hover:text-white transition-colors">
            Course Videos
          </a>
          <a href="#pricing" className="hover:text-white transition-colors">
            Price
          </a>
          <a href="#faq" className="hover:text-white transition-colors">
            FAQ
          </a>
        </nav>

        <div className="flex items-center gap-2.5">
          {user ? (
            <>
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 px-3 py-2 text-xs sm:text-sm font-medium text-white transition-all active:scale-95"
              >
                <PlayCircle className="h-4 w-4 text-amber-400" />
                <span>{isEnrolled ? "My Course" : "Dashboard"}</span>
              </Link>
              {!isEnrolled && (
                <Link
                  href="/checkout"
                  className="btn-shimmer inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-amber-400 to-orange-500 px-3.5 py-2 text-xs sm:text-sm font-bold text-zinc-950 shadow-lg shadow-amber-500/25 hover:brightness-110 hover:-translate-y-0.5 active:scale-95 transition-all"
                >
                  <Sparkles className="h-4 w-4" />
                  <span>Buy ₹{COURSE_INFO.priceINR}</span>
                </Link>
              )}
              <button
                onClick={() => signOut()}
                title={`Logout (${user.email})`}
                className="inline-flex items-center justify-center rounded-lg border border-zinc-800 p-2 text-zinc-400 hover:bg-zinc-800 hover:text-white active:scale-95 transition-all cursor-pointer"
              >
                <LogOut className="h-4 w-4" />
              </button>
            </>
          ) : (
            <>
              <Link
                href="/auth"
                className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-700 bg-zinc-900 px-3.5 py-2 text-xs sm:text-sm font-medium text-zinc-200 hover:bg-zinc-800 active:scale-95 transition-all"
              >
                <User className="h-4 w-4 text-zinc-400" />
                <span>Login / Sign Up</span>
              </Link>
              <Link
                href="/auth?next=/checkout"
                className="btn-shimmer hidden sm:inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-amber-400 to-orange-500 px-4 py-2 text-sm font-bold text-zinc-950 shadow-lg shadow-amber-500/25 hover:brightness-110 hover:-translate-y-0.5 active:scale-95 transition-all"
              >
                <span>Buy Course</span>
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
