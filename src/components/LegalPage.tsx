import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { COURSE_INFO } from "@/data/course";

export function LegalPage({
  title,
  updatedAt = "December 2026",
  children,
}: {
  title: string;
  updatedAt?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col bg-[#09090B]">
      <Navbar />
      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-12 sm:px-6">
        <Link
          href="/"
          className="text-xs text-amber-400 hover:underline inline-block mb-6"
        >
          ← Back to Home
        </Link>
        <h1 className="text-3xl font-extrabold text-white">{title}</h1>
        <p className="mt-2 text-xs text-zinc-500">
          Last updated: {updatedAt} • {COURSE_INFO.brandName} ({COURSE_INFO.instagramHandle})
        </p>
        <div className="mt-8 space-y-5 text-sm text-zinc-300 leading-relaxed">
          {children}
        </div>
      </main>
      <footer className="border-t border-zinc-800/80 py-6 text-center text-xs text-zinc-500">
        © 2026 {COURSE_INFO.brandName}. All rights reserved.
      </footer>
    </div>
  );
}
