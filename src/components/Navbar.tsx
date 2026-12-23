"use client";

import Link from "next/link";
import { Clapperboard, LogOut, PlayCircle, Sparkles, User } from "lucide-react";
import { useAuth } from "@/lib/auth-context";
import { COURSE_INFO } from "@/data/course";

export function Navbar() {
  const { user, isEnrolled, signOut, isDemoMode } = useAuth();

  return (
    <header className="sticky top-0 z-50 border-b border-[#E7D8C3] bg-[#FDF6EC]/90 backdrop-blur-xl">
      {isDemoMode && (
        <div className="bg-amber-100 border-b border-amber-200 px-4 py-1.5 text-center text-xs text-amber-900">
          <span className="font-semibold">Demo Mode Active:</span> Add Supabase &amp; Razorpay keys in{" "}
          <code className="rounded bg-amber-200/70 px-1.5 py-0.5 font-mono text-[11px]">
            .env.local
          </code>{" "}
          for live mode.
        </div>
      )}
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#E59A1A] to-[#D94E28] text-white shadow-md shadow-orange-500/20 transition-transform group-hover:scale-105">
            <Clapperboard className="h-5 w-5" />
          </div>
          <div>
            <span className="text-base font-bold tracking-tight text-[#231914]">
              {COURSE_INFO.brandName}
            </span>
            <span className="hidden sm:inline-block ml-2 rounded-full bg-[#F5E6D0] px-2.5 py-0.5 text-[10px] font-semibold text-[#B9381E] border border-[#E7D8C3]">
              {COURSE_INFO.instagramHandle}
            </span>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-[#6B5647]">
          <a href="#workflow" className="hover:text-[#D94E28] transition-colors">
            क्या सीखेंगे
          </a>
          <a href="#curriculum" className="hover:text-[#D94E28] transition-colors">
            कोर्स वीडियो
          </a>
          <a href="#pricing" className="hover:text-[#D94E28] transition-colors">
            फीस
          </a>
          <a href="#faq" className="hover:text-[#D94E28] transition-colors">
            सवाल-जवाब
          </a>
        </nav>

        <div className="flex items-center gap-2.5">
          {user ? (
            <>
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-1.5 rounded-lg bg-white hover:bg-[#FAF0E1] border border-[#E7D8C3] px-3 py-2 text-xs sm:text-sm font-semibold text-[#231914] transition-colors shadow-xs"
              >
                <PlayCircle className="h-4 w-4 text-[#D94E28]" />
                <span>{isEnrolled ? "मेरा कोर्स" : "डैशबोर्ड"}</span>
              </Link>
              {!isEnrolled && (
                <Link
                  href="/checkout"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-[#E59A1A] to-[#D94E28] px-3.5 py-2 text-xs sm:text-sm font-bold text-white shadow-md shadow-orange-500/20 hover:brightness-110 transition-all"
                >
                  <Sparkles className="h-4 w-4" />
                  <span>खरीदें ₹{COURSE_INFO.priceINR}</span>
                </Link>
              )}
              <button
                onClick={() => signOut()}
                title={`Logout (${user.email})`}
                className="inline-flex items-center justify-center rounded-lg border border-[#E7D8C3] bg-white p-2 text-[#6B5647] hover:bg-[#FAF0E1] hover:text-[#231914] transition-colors cursor-pointer"
              >
                <LogOut className="h-4 w-4" />
              </button>
            </>
          ) : (
            <>
              <Link
                href="/auth"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#E7D8C3] bg-white px-3.5 py-2 text-xs sm:text-sm font-semibold text-[#231914] hover:bg-[#FAF0E1] transition-colors"
              >
                <User className="h-4 w-4 text-[#6B5647]" />
                <span>लॉगिन / साइन-अप</span>
              </Link>
              <Link
                href="/auth?next=/checkout"
                className="hidden sm:inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-[#E59A1A] to-[#D94E28] px-4 py-2 text-sm font-bold text-white shadow-md shadow-orange-500/20 hover:brightness-110 transition-all"
              >
                <span>कोर्स खरीदें</span>
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
