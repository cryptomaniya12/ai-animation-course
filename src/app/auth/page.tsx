"use client";

import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { ArrowRight, Lock, Mail, User, Sparkles } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { useAuth } from "@/lib/auth-context";

function AuthForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const nextUrl = searchParams.get("next") || "/dashboard";

  const { signUp, signIn, isDemoMode } = useAuth();
  const [mode, setMode] = useState<"signup" | "login">("signup");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    if (!email.includes("@")) {
      setError("Kripya sahi email address daalein.");
      return;
    }
    if (password.length < 6) {
      setError("Password kam se kam 6 characters ka hona chahiye.");
      return;
    }

    setSubmitting(true);
    const res =
      mode === "signup"
        ? await signUp(name, email, password)
        : await signIn(email, password);
    setSubmitting(false);

    if (res.error) {
      setError(res.error);
      return;
    }

    router.push(nextUrl);
  }

  return (
    <div className="w-full max-w-md rounded-3xl border border-zinc-800 bg-[#121217] p-7 sm:p-9 shadow-2xl">
      <div className="text-center mb-7">
        <div className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/10 border border-amber-500/25 px-3 py-1 text-xs font-medium text-amber-300 mb-3">
          <Sparkles className="h-3.5 w-3.5" />
          <span>{isDemoMode ? "Demo Auth Mode" : "Student Portal"}</span>
        </div>
        <h1 className="text-2xl font-extrabold text-white">
          {mode === "signup" ? "Apna Account Banayein" : "Wapas Swagat Hai"}
        </h1>
        <p className="mt-1.5 text-sm text-zinc-400">
          {mode === "signup"
            ? "Course buy aur access karne ke liye email se sign up karein"
            : "Apne registered email se login karein"}
        </p>
      </div>

      {/* Mode Switcher */}
      <div className="grid grid-cols-2 rounded-xl bg-zinc-900 p-1 border border-zinc-800 mb-6">
        <button
          type="button"
          onClick={() => {
            setMode("signup");
            setError("");
          }}
          className={`rounded-lg py-2 text-sm font-semibold transition-all active:scale-95 cursor-pointer ${
            mode === "signup"
              ? "bg-amber-400 text-zinc-950 shadow"
              : "text-zinc-400 hover:text-white"
          }`}
        >
          Sign Up
        </button>
        <button
          type="button"
          onClick={() => {
            setMode("login");
            setError("");
          }}
          className={`rounded-lg py-2 text-sm font-semibold transition-all active:scale-95 cursor-pointer ${
            mode === "login"
              ? "bg-amber-400 text-zinc-950 shadow"
              : "text-zinc-400 hover:text-white"
          }`}
        >
          Log In
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {mode === "signup" && (
          <div>
            <label className="block text-xs font-medium text-zinc-300 mb-1.5">
              Full Name
            </label>
            <div className="relative">
              <User className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-500" />
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Rahul Sharma"
                className="w-full rounded-xl border border-zinc-800 bg-zinc-950 pl-10 pr-4 py-3 text-sm text-white placeholder:text-zinc-600 focus:border-amber-500 focus:outline-none transition-colors"
              />
            </div>
          </div>
        )}

        <div>
          <label className="block text-xs font-medium text-zinc-300 mb-1.5">
            Email Address
          </label>
          <div className="relative">
            <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-500" />
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full rounded-xl border border-zinc-800 bg-zinc-950 pl-10 pr-4 py-3 text-sm text-white placeholder:text-zinc-600 focus:border-amber-500 focus:outline-none transition-colors"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-medium text-zinc-300 mb-1.5">
            Password
          </label>
          <div className="relative">
            <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-500" />
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Min 6 characters"
              className="w-full rounded-xl border border-zinc-800 bg-zinc-950 pl-10 pr-4 py-3 text-sm text-white placeholder:text-zinc-600 focus:border-amber-500 focus:outline-none transition-colors"
            />
          </div>
        </div>

        {error && (
          <div className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-xs text-red-300">
            {error}
          </div>
        )}

        <button
          type="submit"
          disabled={submitting}
          className="btn-shimmer group w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber-400 to-orange-500 px-5 py-3.5 text-sm font-bold text-zinc-950 shadow-lg shadow-amber-500/25 hover:brightness-110 hover:-translate-y-0.5 active:scale-[0.96] transition-all disabled:opacity-60 cursor-pointer"
        >
          <span>
            {submitting
              ? "Please wait..."
              : mode === "signup"
              ? "Create Account & Continue"
              : "Login & Continue"}
          </span>
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </button>
      </form>

      <p className="mt-6 text-center text-xs text-zinc-500">
        <Link href="/" className="hover:text-zinc-300 underline">
          ← Home par wapas jayein
        </Link>
      </p>
    </div>
  );
}

export default function AuthPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#09090B]">
      <Navbar />
      <main className="flex-1 flex items-center justify-center px-4 py-12">
        <Suspense
          fallback={
            <div className="text-sm text-zinc-400">Loading authentication...</div>
          }
        >
          <AuthForm />
        </Suspense>
      </main>
    </div>
  );
}
