"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  CreditCard,
  Lock,
  ShieldCheck,
  Sparkles,
  Smartphone,
  Video,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { COURSE_INFO } from "@/data/course";
import { useAuth } from "@/lib/auth-context";

declare global {
  interface Window {
    Razorpay?: new (options: Record<string, unknown>) => {
      open: () => void;
    };
  }
}

export default function CheckoutPage() {
  const router = useRouter();
  const { user, isEnrolled, loading, markEnrolled } = useAuth();
  const [paying, setPaying] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!loading && !user) {
      router.replace("/auth?next=/checkout");
    }
    if (!loading && isEnrolled) {
      router.replace("/dashboard");
    }
  }, [loading, user, isEnrolled, router]);

  async function handlePayment() {
    if (!user) return;
    setError("");
    setPaying(true);

    try {
      const res = await fetch("/api/razorpay/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: user.email, userId: user.id }),
      });
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Order creation failed");
      }

      if (data.demo) {
        await markEnrolled(`demo_pay_${Date.now()}`);
        router.push("/dashboard");
        return;
      }

      if (!window.Razorpay) {
        throw new Error("Razorpay SDK load nahi hua. Page refresh karke try karein.");
      }

      const rzp = new window.Razorpay({
        key: data.keyId,
        amount: data.amount,
        currency: data.currency,
        name: COURSE_INFO.brandName,
        description: COURSE_INFO.title,
        order_id: data.orderId,
        prefill: {
          name: user.name,
          email: user.email,
        },
        theme: {
          color: "#D94E28",
        },
        handler: async (response: {
          razorpay_order_id: string;
          razorpay_payment_id: string;
          razorpay_signature: string;
        }) => {
          const verifyRes = await fetch("/api/razorpay/verify", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              ...response,
              userId: user.id,
              email: user.email,
            }),
          });
          const verifyData = await verifyRes.json();
          if (verifyData.verified) {
            await markEnrolled(response.razorpay_payment_id);
            router.push("/dashboard");
          } else {
            setError("Payment verification failed. Support se contact karein.");
            setPaying(false);
          }
        },
        modal: {
          ondismiss: () => {
            setPaying(false);
          },
        },
      });

      rzp.open();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Payment start nahi ho paya.");
      setPaying(false);
    }
  }

  if (loading || !user) {
    return (
      <div className="min-h-screen flex flex-col bg-[#FDF6EC]">
        <Navbar />
        <main className="flex-1 flex items-center justify-center text-sm text-[#5C493B]">
          Loading checkout...
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#FDF6EC]">
      <Navbar />
      <main className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-lg rounded-3xl border border-[#E7D8C3] bg-white p-7 sm:p-9 shadow-xl shadow-orange-900/10">
          <div className="flex items-center justify-between border-b border-[#E7D8C3] pb-5">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#D94E28]">
                सुरक्षित पेमेंट (Secure Checkout)
              </span>
              <h1 className="text-xl sm:text-2xl font-extrabold text-[#231914] mt-1">
                {COURSE_INFO.title}
              </h1>
            </div>
            <Lock className="h-5 w-5 text-[#2B7A4B] shrink-0" />
          </div>

          <div className="mt-5 rounded-2xl bg-[#FAF0E1] border border-[#E7D8C3] p-4 text-sm">
            <p className="text-[#6B5647] text-xs">आपका ईमेल (Signed in as):</p>
            <p className="font-bold text-[#231914] mt-0.5">{user.email}</p>
            <p className="text-[11px] text-[#6B5647] mt-1">
              पेमेंट के बाद इसी ईमेल पर पूरा कोर्स अनलॉक होगा।
            </p>
          </div>

          <div className="mt-6 space-y-2.5 text-sm">
            <div className="flex justify-between text-[#6B5647]">
              <span>कोर्स की असली फीस</span>
              <span className="line-through">₹{COURSE_INFO.originalPriceINR}</span>
            </div>
            <div className="flex justify-between text-[#2B7A4B] font-medium">
              <span>स्पेशल छूट (75% OFF)</span>
              <span>- ₹{COURSE_INFO.originalPriceINR - COURSE_INFO.priceINR}</span>
            </div>
            <div className="flex justify-between border-t border-[#E7D8C3] pt-3 text-lg font-extrabold text-[#231914]">
              <span>कुल पेमेंट</span>
              <span>₹{COURSE_INFO.priceINR}</span>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3 text-xs text-[#3B2E26] font-medium">
            <div className="flex items-center gap-2 rounded-xl border border-[#E7D8C3] bg-[#FDF6EC] px-3 py-2.5">
              <Smartphone className="h-4 w-4 text-[#D94E28]" />
              <span>UPI / GPay / PhonePe</span>
            </div>
            <div className="flex items-center gap-2 rounded-xl border border-[#E7D8C3] bg-[#FDF6EC] px-3 py-2.5">
              <CreditCard className="h-4 w-4 text-[#D94E28]" />
              <span>Debit / Credit Cards</span>
            </div>
          </div>

          {error && (
            <div className="mt-5 rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-xs text-red-700 font-medium">
              {error}
            </div>
          )}

          <button
            onClick={handlePayment}
            disabled={paying}
            className="mt-6 w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#E59A1A] to-[#D94E28] px-6 py-4 text-base font-bold text-white shadow-lg shadow-orange-600/25 hover:brightness-105 transition-all disabled:opacity-60 cursor-pointer"
          >
            <Sparkles className="h-5 w-5" />
            <span>
              {paying
                ? "पेमेंट शुरू हो रहा है..."
                : `₹${COURSE_INFO.priceINR} पेमेंट करें और कोर्स खोलें`}
            </span>
          </button>

          <div className="mt-4 flex items-center justify-center gap-2 text-xs text-[#6B5647]">
            <ShieldCheck className="h-4 w-4 text-[#2B7A4B]" />
            <span>100% सुरक्षित • तुरंत एक्सेस • लाइफटाइम वैलिडिटी</span>
          </div>

          <div className="mt-6 text-center">
            <a
              href={COURSE_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-[#B9381E] hover:underline inline-flex items-center gap-1.5 font-semibold"
            >
              <Video className="h-3.5 w-3.5 text-[#D94E28]" />
              <span>Create This Type Similar Video ({COURSE_INFO.instagramHandle})</span>
            </a>
          </div>
        </div>
      </main>
    </div>
  );
}
