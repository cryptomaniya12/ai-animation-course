import { NextResponse } from "next/server";
import Razorpay from "razorpay";
import { COURSE_INFO } from "@/data/course";

export async function POST(req: Request) {
  try {
    const { email, userId } = (await req.json()) as {
      email?: string;
      userId?: string;
    };

    const keyId = process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID;
    const keySecret = process.env.RAZORPAY_KEY_SECRET;

    if (!keyId || !keySecret) {
      return NextResponse.json({
        demo: true,
        amount: COURSE_INFO.priceINR * 100,
        currency: "INR",
      });
    }

    const razorpay = new Razorpay({
      key_id: keyId,
      key_secret: keySecret,
    });

    const order = await razorpay.orders.create({
      amount: COURSE_INFO.priceINR * 100,
      currency: "INR",
      receipt: `rcpt_${Date.now()}`,
      notes: {
        email: email || "",
        userId: userId || "",
        course: COURSE_INFO.title,
      },
    });

    return NextResponse.json({
      demo: false,
      orderId: order.id,
      amount: order.amount,
      currency: order.currency,
      keyId,
    });
  } catch (err) {
    console.error("Razorpay order creation failed:", err);
    return NextResponse.json(
      { error: "Unable to create payment order" },
      { status: 500 }
    );
  }
}
