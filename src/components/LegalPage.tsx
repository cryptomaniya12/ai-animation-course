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
    <div className="min-h-screen flex flex-col bg-[#FDF6EC] text-[#231914]">
      <Navbar />
      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-12 sm:px-6">
        <Link
          href="/"
          className="text-xs font-semibold text-[#D94E28] hover:underline inline-block mb-6"
        >
          ← Back to Home
        </Link>
        <h1 className="text-3xl font-extrabold text-[#231914]">{title}</h1>
        <p className="mt-2 text-xs text-[#6B5647]">
          Last updated: {updatedAt} • {COURSE_INFO.brandName} ({COURSE_INFO.instagramHandle})
        </p>
        <div className="mt-8 space-y-5 text-sm text-[#4A3B31] leading-relaxed [&_h2]:text-[#231914]">
          {children}
        </div>
      </main>
      <footer className="border-t border-[#E7D8C3] bg-[#FAF0E1] py-6 text-center text-xs text-[#6B5647]">
        © 2026 {COURSE_INFO.brandName}. All rights reserved.
      </footer>
    </div>
  );
}
