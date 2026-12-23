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
    <div className="min-h-screen flex flex-col bg-[#FDF6EC] text-[#231914]">
      <Navbar />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden pt-10 pb-16 sm:pt-14 sm:pb-24">
          <div className="pointer-events-none absolute inset-0 -z-10">
            <div className="absolute left-1/2 top-0 h-[380px] w-[700px] -translate-x-1/2 rounded-full bg-amber-300/25 blur-[120px]" />
            <div className="absolute right-0 top-1/3 h-[280px] w-[380px] rounded-full bg-orange-300/20 blur-[120px]" />
          </div>

          <div className="mx-auto max-w-6xl px-4 sm:px-6 text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#E59A1A]/40 bg-[#FFF5E1] px-4 py-1.5 text-xs sm:text-sm font-semibold text-[#B9381E] mb-6 shadow-xs">
              <Flame className="h-4 w-4 text-[#D94E28]" />
              <span>
                {COURSE_INFO.instagramHandle} • {COURSE_INFO.discountLabel}
              </span>
            </div>

            <h1 className="mx-auto max-w-4xl text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#231914] leading-[1.18]">
              अब अपने फ़ोन से बनाएं{" "}
              <span className="bg-gradient-to-r from-[#D94E28] via-[#E59A1A] to-[#B9381E] bg-clip-text text-transparent">
                दिल छू लेने वाले 2D AI कार्टून वीडियो
              </span>
            </h1>

            <p className="mx-auto mt-5 max-w-2xl text-base sm:text-lg text-[#5C493B] leading-relaxed">
              {COURSE_INFO.tagline}
            </p>

            {/* Real Course Banner */}
            <div className="mx-auto mt-8 max-w-4xl overflow-hidden rounded-3xl border-2 border-[#E7D8C3] bg-white shadow-xl shadow-orange-900/10">
              <img
                src={COURSE_INFO.bannerImage}
                alt="AI Animation Course Banner by gaon_ghar.ai"
                className="w-full h-auto object-cover"
              />
            </div>

            {/* Trust Stats */}
            <div className="mt-7 flex flex-wrap items-center justify-center gap-4 sm:gap-8 text-xs sm:text-sm text-[#5C493B]">
              <div className="flex items-center gap-1.5">
                <Star className="h-4 w-4 fill-[#E59A1A] text-[#E59A1A]" />
                <span className="font-bold text-[#231914]">{COURSE_INFO.rating}/5</span>
                <span>रेटिंग</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Users className="h-4 w-4 text-[#D94E28]" />
                <span className="font-bold text-[#231914]">{COURSE_INFO.studentsCount}</span>
                <span>जुड़ चुके हैं</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Film className="h-4 w-4 text-[#2B7A4B]" />
                <span>{COURSE_INFO.totalDuration}</span>
              </div>
            </div>

            {/* CTAs */}
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href={enrollHref}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#E59A1A] to-[#D94E28] px-8 py-4 text-base font-bold text-white shadow-lg shadow-orange-600/25 hover:brightness-105 transition-all"
              >
                <span>
                  {isEnrolled
                    ? "मेरा कोर्स खोलें"
                    : `अभी जुड़ें — ₹${COURSE_INFO.priceINR}`}
                </span>
                {!isEnrolled && (
                  <span className="text-xs line-through opacity-80 font-semibold">
                    ₹{COURSE_INFO.originalPriceINR}
                  </span>
                )}
                <ArrowRight className="h-5 w-5" />
              </Link>

              <a
                href={COURSE_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl border-2 border-[#D94E28]/30 bg-white px-7 py-3.5 text-base font-bold text-[#B9381E] hover:bg-[#FFF5E1] transition-colors shadow-xs"
              >
                <Video className="h-5 w-5 text-[#D94E28]" />
                <span>Create This Type Similar Video</span>
              </a>
            </div>

            <p className="mt-4 text-xs text-[#6B5647]">
              30 सेकंड में ईमेल साइन-अप • UPI, GPay, PhonePe और सभी कार्ड स्वीकार्य
            </p>
          </div>
        </section>

        {/* 4-Step Workflow */}
        <section id="workflow" className="border-t border-[#E7D8C3] bg-[#FAF0E1] py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <h2 className="text-2xl sm:text-4xl font-extrabold text-[#231914]">
                इस कोर्स में आप क्या सीखेंगे?
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#5C493B]">
                वही 4-स्टेप तरीका जिससे {COURSE_INFO.instagramHandle} पर 15M से 80M+ व्यूज़ वाली गांव-घर की इमोशनल कहानियां बनती हैं।
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {COURSE_INFO.workflowSteps.map((item) => (
                <div
                  key={item.step}
                  className="rounded-2xl border border-[#E7D8C3] bg-white p-6 shadow-xs hover:border-[#E59A1A] transition-colors"
                >
                  <span className="inline-block font-mono text-xs font-bold text-[#B9381E] bg-[#FFF5E1] border border-[#E59A1A]/40 rounded-lg px-2.5 py-1 mb-4">
                    STEP {item.step}
                  </span>
                  <h3 className="text-lg font-bold text-[#231914] mb-2">{item.title}</h3>
                  <p className="text-sm text-[#5C493B] leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Curriculum Accordion */}
        <section id="curriculum" className="py-16 sm:py-20 border-t border-[#E7D8C3] bg-[#FDF6EC]">
          <div className="mx-auto max-w-4xl px-4 sm:px-6">
            <div className="text-center mb-12">
              <h2 className="text-2xl sm:text-4xl font-extrabold text-[#231914]">
                कोर्स के अंदर क्या मिलेगा? (3 पूरे पार्ट्स)
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#5C493B]">
                {COURSE_INFO.totalDuration} • हर स्टेप की पूरी प्रैक्टिकल स्क्रीन रिकॉर्डिंग
              </p>
            </div>

            <div className="space-y-4">
              {COURSE_INFO.modules.map((mod) => {
                const isOpen = openModule === mod.id;
                return (
                  <div
                    key={mod.id}
                    className="rounded-2xl border border-[#E7D8C3] bg-white overflow-hidden shadow-xs"
                  >
                    <button
                      onClick={() => setOpenModule(isOpen ? "" : mod.id)}
                      className="w-full flex items-center justify-between px-6 py-5 text-left hover:bg-[#FFF9F0] transition-colors cursor-pointer"
                    >
                      <div>
                        <h3 className="text-base sm:text-lg font-bold text-[#231914]">
                          {mod.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-[#6B5647] mt-0.5">
                          {mod.subtitle}
                        </p>
                      </div>
                      <ChevronDown
                        className={`h-5 w-5 text-[#6B5647] transition-transform ${
                          isOpen ? "rotate-180 text-[#D94E28]" : ""
                        }`}
                      />
                    </button>

                    {isOpen && (
                      <div className="border-t border-[#E7D8C3] divide-y divide-[#F2E7D7]">
                        {mod.lessons.map((lesson) => (
                          <div
                            key={lesson.id}
                            className="flex items-center justify-between px-6 py-4 gap-4"
                          >
                            <div className="flex items-start gap-3">
                              <Lock className="h-4 w-4 text-[#D94E28] mt-1 shrink-0" />
                              <div>
                                <p className="text-sm font-semibold text-[#231914]">
                                  {lesson.title}
                                </p>
                                <p className="text-xs text-[#5C493B] mt-0.5">
                                  {lesson.description}
                                </p>
                              </div>
                            </div>
                            <span className="text-xs font-mono text-[#6B5647] shrink-0">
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
        <section id="pricing" className="py-16 sm:py-24 border-t border-[#E7D8C3] bg-[#FAF0E1]">
          <div className="mx-auto max-w-xl px-4 sm:px-6">
            <div className="relative rounded-3xl border-2 border-[#E59A1A]/60 bg-white p-8 sm:p-10 shadow-xl shadow-orange-900/10">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF5E1] border border-[#E59A1A]/40 px-3 py-1 text-xs font-bold text-[#B9381E] mb-5">
                <Sparkles className="h-3.5 w-3.5 text-[#D94E28]" />
                <span>सीमित समय का ऑफर</span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#231914]">
                {COURSE_INFO.title}
              </h2>

              <div className="mt-5 flex items-baseline gap-3">
                <span className="text-5xl font-black text-[#231914]">
                  ₹{COURSE_INFO.priceINR}
                </span>
                <span className="text-xl text-[#8A7566] line-through">
                  ₹{COURSE_INFO.originalPriceINR}
                </span>
                <span className="rounded-md bg-[#E8F5ED] px-2.5 py-0.5 text-xs font-bold text-[#2B7A4B]">
                  75% की बचत
                </span>
              </div>

              <ul className="mt-7 space-y-3.5">
                {COURSE_INFO.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-[#3B2E26]">
                    <CheckCircle2 className="h-5 w-5 text-[#2B7A4B] shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <Link
                href={enrollHref}
                className="mt-8 w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#E59A1A] to-[#D94E28] px-6 py-4 text-base font-bold text-white shadow-lg shadow-orange-600/25 hover:brightness-105 transition-all"
              >
                <span>
                  {isEnrolled
                    ? "मेरा कोर्स खोलें"
                    : user
                    ? `₹${COURSE_INFO.priceINR} पेमेंट करके कोर्स खोलें`
                    : "ईमेल से साइन-अप करें और खरीदें"}
                </span>
                <ArrowRight className="h-5 w-5" />
              </Link>

              <div className="mt-4 flex items-center justify-center gap-2 text-xs text-[#6B5647]">
                <ShieldCheck className="h-4 w-4 text-[#2B7A4B]" />
                <span>Razorpay द्वारा सुरक्षित • पेमेंट के तुरंत बाद एक्सेस</span>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="py-16 sm:py-20 border-t border-[#E7D8C3] bg-[#FDF6EC]">
          <div className="mx-auto max-w-3xl px-4 sm:px-6">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#231914] text-center mb-10">
              अक्सर पूछे जाने वाले सवाल
            </h2>
            <div className="space-y-4">
              {COURSE_INFO.faqs.map((faq) => (
                <div
                  key={faq.q}
                  className="rounded-2xl border border-[#E7D8C3] bg-white p-6 shadow-xs"
                >
                  <h3 className="text-base font-bold text-[#231914]">{faq.q}</h3>
                  <p className="mt-2 text-sm text-[#5C493B] leading-relaxed">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#E7D8C3] bg-[#FAF0E1] py-8 text-center text-xs text-[#6B5647]">
        <div className="mx-auto max-w-6xl px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© 2026 {COURSE_INFO.brandName}. All rights reserved.</p>
          <div className="flex flex-wrap items-center justify-center gap-5 text-[#5C493B] font-medium">
            <Link href="/privacy-policy" className="hover:text-[#D94E28] transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-[#D94E28] transition-colors">
              Terms &amp; Conditions
            </Link>
            <Link href="/refund-policy" className="hover:text-[#D94E28] transition-colors">
              Refund Policy
            </Link>
            <Link href="/contact" className="hover:text-[#D94E28] transition-colors">
              Contact Us
            </Link>
          </div>
          <p>Official Course by {COURSE_INFO.instagramHandle}</p>
        </div>
      </footer>
    </div>
  );
}
