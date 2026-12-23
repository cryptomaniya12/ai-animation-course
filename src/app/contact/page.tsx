import { LegalPage } from "@/components/LegalPage";
import { COURSE_INFO } from "@/data/course";

export default function ContactPage() {
  return (
    <LegalPage title="Contact Us">
      <p>
        Have questions about the course, login, or payment? Reach out to our
        support team and we will respond within 24 hours.
      </p>
      <div className="rounded-2xl border border-[#E7D8C3] bg-white p-6 space-y-3 shadow-xs">
        <p>
          <span className="text-[#6B5647]">Owner / Creator:</span>{" "}
          <strong className="text-[#231914]">{COURSE_INFO.brandName}</strong>
        </p>
        <p>
          <span className="text-[#6B5647]">Instagram DM:</span>{" "}
          <strong className="text-[#D94E28]">{COURSE_INFO.instagramHandle}</strong>
        </p>
        <p>
          <span className="text-[#6B5647]">Support Email:</span>{" "}
          <strong className="text-[#231914]">support@gaunghar.ai</strong>
        </p>
        <p>
          <span className="text-[#6B5647]">Support Hours:</span>{" "}
          <span className="text-[#231914]">Monday – Saturday, 10:00 AM – 7:00 PM IST</span>
        </p>
      </div>
    </LegalPage>
  );
}
