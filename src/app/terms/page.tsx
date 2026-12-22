import { LegalPage } from "@/components/LegalPage";
import { COURSE_INFO } from "@/data/course";

export default function TermsPage() {
  return (
    <LegalPage title="Terms & Conditions">
      <p>
        By accessing or purchasing from <strong>{COURSE_INFO.brandName}</strong>,
        you agree to the following terms and conditions.
      </p>
      <h2 className="text-lg font-bold text-white pt-2">1. Course Access &amp; License</h2>
      <p>
        Upon successful payment, you receive a personal, non-transferable
        license to access the video lessons and resources inside your account.
      </p>
      <h2 className="text-lg font-bold text-white pt-2">2. Prohibited Sharing</h2>
      <p>
        Downloading, screen-recording for redistribution, reselling, or sharing
        your login credentials publicly is strictly prohibited and may result in
        account termination.
      </p>
      <h2 className="text-lg font-bold text-white pt-2">3. Pricing &amp; Updates</h2>
      <p>
        Course prices are subject to promotional changes. Enrolled students
        retain lifetime access to the purchased curriculum.
      </p>
    </LegalPage>
  );
}
