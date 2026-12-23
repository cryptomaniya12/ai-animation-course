import { LegalPage } from "@/components/LegalPage";
import { COURSE_INFO } from "@/data/course";

export default function ContactPage() {
  return (
    <LegalPage title="Contact Us">
      <p>
        Have questions about the course, login, or payment? Reach out to our
        support team and we will respond within 24 hours.
      </p>
      <div className="rounded-2xl border border-zinc-800 bg-[#121217] p-6 space-y-3">
        <p>
          <span className="text-zinc-400">Owner / Creator:</span>{" "}
          <strong className="text-white">{COURSE_INFO.brandName}</strong>
        </p>
        <p>
          <span className="text-zinc-400">Instagram DM:</span>{" "}
          <strong className="text-amber-400">{COURSE_INFO.instagramHandle}</strong>
        </p>
        <p>
          <span className="text-zinc-400">Support Email:</span>{" "}
          <strong className="text-white">support@gaunghar.ai</strong>
        </p>
        <p>
          <span className="text-zinc-400">Support Hours:</span>{" "}
          <span className="text-zinc-200">Monday – Saturday, 10:00 AM – 7:00 PM IST</span>
        </p>
      </div>
    </LegalPage>
  );
}
