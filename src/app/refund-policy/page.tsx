import { LegalPage } from "@/components/LegalPage";
import { COURSE_INFO } from "@/data/course";

export default function RefundPolicyPage() {
  return (
    <LegalPage title="Refund & Cancellation Policy">
      <p>
        Thank you for enrolling in{" "}
        <strong>{COURSE_INFO.title}</strong> by {COURSE_INFO.brandName}.
      </p>
      <h2 className="text-lg font-bold text-white pt-2">1. Digital Product Policy</h2>
      <p>
        Since our course provides instant digital access to all video lessons
        and downloadable resources immediately after payment, all purchases are
        generally non-refundable.
      </p>
      <h2 className="text-lg font-bold text-white pt-2">2. Duplicate or Failed Payments</h2>
      <p>
        If your money was deducted twice or deducted without unlocking the
        course, please contact us within 48 hours with your payment ID and
        registered email. Verified duplicate charges are refunded within 5-7
        business days to the original payment method.
      </p>
    </LegalPage>
  );
}
