"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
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
          color: "#F59E0B",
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
      <div className="min-h-screen flex flex-col bg-[#09090B]">
        <Navbar />
        <main className="flex-1 flex items-center justify-center text-sm text-zinc-400">
          Loading checkout...
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#09090B]">
      <Navbar />
      <main className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-lg rounded-3xl border border-zinc-800 bg-[#121217] p-7 sm:p-9 shadow-2xl">
          <div className="flex items-center justify-between border-b border-zinc-800 pb-5">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-amber-400">
                Secure Checkout
              </span>
              <h1 className="text-xl sm:text-2xl font-extrabold text-white mt-1">
                {COURSE_INFO.title}
              </h1>
            </div>
            <Lock className="h-5 w-5 text-emerald-400 shrink-0" />
          </div>

          <div className="mt-5 rounded-2xl bg-zinc-900/70 border border-zinc-800 p-4 text-sm">
            <p className="text-zinc-400 text-xs">Signed in as:</p>
            <p className="font-semibold text-white mt-0.5">{user.email}</p>
            <p className="text-[11px] text-zinc-500 mt-1">
              Payment ke baad isi email par course unlock hoga.
            </p>
          </div>

          <div className="mt-6 space-y-2.5 text-sm">
            <div className="flex justify-between text-zinc-400">
              <span>Course Regular Price</span>
              <span className="line-through">₹{COURSE_INFO.originalPriceINR}</span>
            </div>
            <div className="flex justify-between text-emerald-400">
              <span>Special Discount</span>
              <span>- ₹{COURSE_INFO.originalPriceINR - COURSE_INFO.priceINR}</span>
            </div>
            <div className="flex justify-between border-t border-zinc-800 pt-3 text-lg font-extrabold text-white">
              <span>Total Payable</span>
              <span>₹{COURSE_INFO.priceINR}</span>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3 text-xs text-zinc-300">
            <div className="flex items-center gap-2 rounded-xl border border-zinc-800 bg-zinc-950/60 px-3 py-2.5">
              <Smartphone className="h-4 w-4 text-amber-400" />
              <span>UPI / GPay / PhonePe</span>
            </div>
            <div className="flex items-center gap-2 rounded-xl border border-zinc-800 bg-zinc-950/60 px-3 py-2.5">
              <CreditCard className="h-4 w-4 text-amber-400" />
              <span>Debit / Credit Cards</span>
            </div>
          </div>

          {error && (
            <div className="mt-5 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-xs text-red-300">
              {error}
            </div>
          )}

          <button
            onClick={handlePayment}
            disabled={paying}
            className="btn-shimmer mt-6 w-full inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-amber-400 via-amber-500 to-orange-500 px-6 py-4 text-base font-extrabold text-zinc-950 shadow-xl shadow-amber-500/25 hover:brightness-110 hover:-translate-y-0.5 active:scale-[0.96] transition-all disabled:opacity-60 cursor-pointer"
          >
            <Sparkles className="h-5 w-5" />
            <span>
              {paying
                ? "Processing Payment..."
                : `Pay ₹${COURSE_INFO.priceINR} & Unlock Course`}
            </span>
          </button>

          <div className="mt-4 flex items-center justify-center gap-2 text-xs text-zinc-500">
            <ShieldCheck className="h-4 w-4 text-emerald-400" />
            <span>100% Safe • Instant Access • Lifetime Validity</span>
          </div>

          <div className="mt-6 text-center">
            <a
              href={COURSE_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-zinc-400 hover:text-amber-300 underline inline-flex items-center gap-1.5"
            >
              <Video className="h-3.5 w-3.5 text-amber-400" />
              <span>Create This Type Similar Video ({COURSE_INFO.instagramHandle})</span>
            </a>
          </div>
        </div>
      </main>
    </div>
  );
}
