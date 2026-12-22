import { LegalPage } from "@/components/LegalPage";
import { COURSE_INFO } from "@/data/course";

export default function PrivacyPolicyPage() {
  return (
    <LegalPage title="Privacy Policy">
      <p>
        At <strong>{COURSE_INFO.brandName}</strong>, we respect your privacy and
        are committed to protecting your personal information.
      </p>
      <h2 className="text-lg font-bold text-white pt-2">1. Information We Collect</h2>
      <p>
        When you sign up or enroll in our course, we collect your name, email
        address, and payment confirmation details required to grant access to
        your student dashboard.
      </p>
      <h2 className="text-lg font-bold text-white pt-2">2. Payment Security</h2>
      <p>
        All online payments are processed securely via Razorpay. We do not store
        your credit/debit card numbers, UPI PIN, or bank credentials on our
        servers.
      </p>
      <h2 className="text-lg font-bold text-white pt-2">3. How We Use Your Data</h2>
      <p>
        Your email is used strictly for account authentication, course access,
        and important course updates. We never sell or rent your personal data
        to third parties.
      </p>
    </LegalPage>
  );
}
