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
      setError("कृपया सही ईमेल पता डालें।");
      return;
    }
    if (password.length < 6) {
      setError("पासवर्ड कम से कम 6 अक्षरों का होना चाहिए।");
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
    <div className="w-full max-w-md rounded-3xl border border-[#E7D8C3] bg-white p-7 sm:p-9 shadow-xl shadow-orange-900/10">
      <div className="text-center mb-7">
        <div className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF5E1] border border-[#E59A1A]/40 px-3 py-1 text-xs font-semibold text-[#B9381E] mb-3">
          <Sparkles className="h-3.5 w-3.5 text-[#D94E28]" />
          <span>{isDemoMode ? "Demo Auth Mode" : "स्टूडेंट पोर्टल"}</span>
        </div>
        <h1 className="text-2xl font-extrabold text-[#231914]">
          {mode === "signup" ? "अपना अकाउंट बनाएं" : "वापस स्वागत है"}
        </h1>
        <p className="mt-1.5 text-sm text-[#5C493B]">
          {mode === "signup"
            ? "कोर्स खरीदने और देखने के लिए ईमेल से साइन-अप करें"
            : "अपने रजिस्टर्ड ईमेल से लॉगिन करें"}
        </p>
      </div>

      {/* Mode Switcher */}
      <div className="grid grid-cols-2 rounded-xl bg-[#FAF0E1] p-1 border border-[#E7D8C3] mb-6">
        <button
          type="button"
          onClick={() => {
            setMode("signup");
            setError("");
          }}
          className={`rounded-lg py-2 text-sm font-bold transition-all cursor-pointer ${
            mode === "signup"
              ? "bg-gradient-to-r from-[#E59A1A] to-[#D94E28] text-white shadow"
              : "text-[#6B5647] hover:text-[#231914]"
          }`}
        >
          Sign Up (नया खाता)
        </button>
        <button
          type="button"
          onClick={() => {
            setMode("login");
            setError("");
          }}
          className={`rounded-lg py-2 text-sm font-bold transition-all cursor-pointer ${
            mode === "login"
              ? "bg-gradient-to-r from-[#E59A1A] to-[#D94E28] text-white shadow"
              : "text-[#6B5647] hover:text-[#231914]"
          }`}
        >
          Log In (लॉगिन)
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {mode === "signup" && (
          <div>
            <label className="block text-xs font-semibold text-[#3B2E26] mb-1.5">
              आपका नाम (Full Name)
            </label>
            <div className="relative">
              <User className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#8A7566]" />
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="जैसे: Rahul Sharma"
                className="w-full rounded-xl border border-[#E7D8C3] bg-[#FDF6EC] pl-10 pr-4 py-3 text-sm text-[#231914] placeholder:text-[#9C8677] focus:border-[#D94E28] focus:outline-none"
              />
            </div>
          </div>
        )}

        <div>
          <label className="block text-xs font-semibold text-[#3B2E26] mb-1.5">
            ईमेल पता (Email Address)
          </label>
          <div className="relative">
            <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#8A7566]" />
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full rounded-xl border border-[#E7D8C3] bg-[#FDF6EC] pl-10 pr-4 py-3 text-sm text-[#231914] placeholder:text-[#9C8677] focus:border-[#D94E28] focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#3B2E26] mb-1.5">
            पासवर्ड (Password)
          </label>
          <div className="relative">
            <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#8A7566]" />
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="कम से कम 6 अक्षर"
              className="w-full rounded-xl border border-[#E7D8C3] bg-[#FDF6EC] pl-10 pr-4 py-3 text-sm text-[#231914] placeholder:text-[#9C8677] focus:border-[#D94E28] focus:outline-none"
            />
          </div>
        </div>

        {error && (
          <div className="rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-xs text-red-700 font-medium">
            {error}
          </div>
        )}

        <button
          type="submit"
          disabled={submitting}
          className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#E59A1A] to-[#D94E28] px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-orange-600/20 hover:brightness-105 transition-all disabled:opacity-60 cursor-pointer"
        >
          <span>
            {submitting
              ? "कृपया प्रतीक्षा करें..."
              : mode === "signup"
              ? "अकाउंट बनाएं और आगे बढ़ें"
              : "लॉगिन करें"}
          </span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </form>

      <p className="mt-6 text-center text-xs text-[#6B5647]">
        <Link href="/" className="hover:text-[#D94E28] underline">
          ← होम पेज पर वापस जाएं
        </Link>
      </p>
    </div>
  );
}

export default function AuthPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FDF6EC]">
      <Navbar />
      <main className="flex-1 flex items-center justify-center px-4 py-12">
        <Suspense
          fallback={
            <div className="text-sm text-[#5C493B]">Loading authentication...</div>
          }
        >
          <AuthForm />
        </Suspense>
      </main>
    </div>
  );
}
