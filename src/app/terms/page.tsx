import Link from "next/link";
import { ShieldCheck, FileText, AlertTriangle, Lock } from "lucide-react";
import { CLINIC_INFO } from "@/data/clinicData";

export const metadata = {
  title: "Terms & Conditions, Privacy & Medical Disclaimer | Dr. Vivek’s Skin & Hair Clinic",
  description:
    "Terms and conditions, appointment policy, privacy notice, and medical disclaimer for Dr. Vivek’s Skin & Hair Clinic, LB Nagar, Hyderabad.",
};

export default function TermsPage() {
  return (
    <div className="bg-[#faf8f5] dark:bg-[#070b14]">
      <section className="bg-[#0b101d] py-16 sm:py-20 text-white">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#e2a890] mb-3">
            Clinic Policies & Legal Notice
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-normal">
            Terms & Conditions
          </h1>
          <p className="mt-3 text-sm sm:text-base text-slate-300">
            Last updated: November 2026 · {CLINIC_INFO.name}, LB Nagar, Hyderabad
          </p>
        </div>
      </section>

      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-5 sm:px-8 space-y-10">
          {/* 1. General Terms */}
          <article className="rounded-3xl border border-slate-200 dark:border-white/12 bg-white dark:bg-[#101726] p-7 sm:p-9 shadow-xs space-y-4">
            <div className="flex items-center gap-3 text-teal-700 dark:text-teal-400">
              <FileText className="h-5 w-5" aria-hidden="true" />
              <h2 className="font-display text-2xl text-slate-900 dark:text-white">
                1. Acceptance of Terms
              </h2>
            </div>
            <p className="text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300">
              By accessing this website or scheduling an appointment with{" "}
              <strong className="text-slate-900 dark:text-white">{CLINIC_INFO.name}</strong> (led by{" "}
              {CLINIC_INFO.doctor.name}, MBBS, MD Dermatology), you agree to be bound by these Terms & Conditions. If you do not agree with any part of these terms, please refrain from using this website or booking services through it.
            </p>
          </article>

          {/* 2. Medical Disclaimer */}
          <article
            id="disclaimer"
            className="rounded-3xl border border-slate-200 dark:border-white/12 bg-white dark:bg-[#101726] p-7 sm:p-9 shadow-xs space-y-4"
          >
            <div className="flex items-center gap-3 text-amber-700 dark:text-amber-400">
              <AlertTriangle className="h-5 w-5" aria-hidden="true" />
              <h2 className="font-display text-2xl text-slate-900 dark:text-white">
                2. Medical Disclaimer & Clinical Outcomes
              </h2>
            </div>
            <ul className="list-disc pl-5 space-y-2.5 text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300">
              <li>
                All content on this website—including treatment descriptions, laser specifications, illustrations, and before/after visual guides—is for{" "}
                <strong className="text-slate-900 dark:text-white">informational purposes only</strong> and does not constitute a medical diagnosis or prescription.
              </li>
              <li>
                Every dermatological, trichological, laser, or minor surgical procedure requires an in-person clinical evaluation by Dr. Kallem Vivek Reddy.
              </li>
              <li>
                <strong className="text-slate-900 dark:text-white">Individual results vary:</strong> Outcomes for acne scars, pigmentation, hair disorders, and laser hair reduction depend on skin type, adherence to post-procedure care, sun protection, and underlying medical factors. No specific outcome is guaranteed.
              </li>
              <li>
                In case of a medical emergency or severe acute reaction, please seek immediate emergency hospital care rather than waiting for an online or WhatsApp reply.
              </li>
            </ul>
          </article>

          {/* 3. Appointments & Cancellations */}
          <article className="rounded-3xl border border-slate-200 dark:border-white/12 bg-white dark:bg-[#101726] p-7 sm:p-9 shadow-xs space-y-4">
            <div className="flex items-center gap-3 text-teal-700 dark:text-teal-400">
              <ShieldCheck className="h-5 w-5" aria-hidden="true" />
              <h2 className="font-display text-2xl text-slate-900 dark:text-white">
                3. Appointments, Timings & Procedures
              </h2>
            </div>
            <ul className="list-disc pl-5 space-y-2.5 text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300">
              <li>
                Submitting the appointment request form opens a WhatsApp message to{" "}
                <strong className="text-slate-900 dark:text-white">+91 {CLINIC_INFO.contact.phoneDisplay}</strong>. Your slot is confirmed only after our clinic desk acknowledges and confirms the time.
              </li>
              <li>
                Regular clinic hours are Monday – Saturday (10:00 am – 1:30 pm & 5:30 pm – 8:30 pm). Sunday consultations (11:30 am – 1:30 pm) are strictly by prior confirmed appointment.
              </li>
              <li>
                If you need to reschedule or cancel, please notify the clinic via phone or WhatsApp at least 4 hours before your scheduled slot.
              </li>
              <li>
                Laser and minor surgical procedures require informed clinical consent at the clinic prior to treatment.
              </li>
            </ul>
          </article>

          {/* 4. Privacy & WhatsApp */}
          <article
            id="privacy"
            className="rounded-3xl border border-slate-200 dark:border-white/12 bg-white dark:bg-[#101726] p-7 sm:p-9 shadow-xs space-y-4"
          >
            <div className="flex items-center gap-3 text-teal-700 dark:text-teal-400">
              <Lock className="h-5 w-5" aria-hidden="true" />
              <h2 className="font-display text-2xl text-slate-900 dark:text-white">
                4. Privacy Policy & Patient Data
              </h2>
            </div>
            <p className="text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300">
              We respect your medical privacy. When you use our booking form, your name, mobile number, and selected concern are formatted locally in your browser to initiate a WhatsApp message directly to the clinic—this website does not store your form submission on third-party marketing databases.
            </p>
            <p className="text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300">
              Information shared during your consultation or via WhatsApp/email ({CLINIC_INFO.contact.email}) is used solely for appointment coordination, clinical care, and follow-up communication, in accordance with applicable Indian healthcare privacy norms.
            </p>
          </article>

          {/* 5. Governing Law */}
          <article className="rounded-3xl border border-slate-200 dark:border-white/12 bg-white dark:bg-[#101726] p-7 sm:p-9 shadow-xs space-y-3">
            <h2 className="font-display text-2xl text-slate-900 dark:text-white">
              5. Intellectual Property & Jurisdiction
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300">
              All branding, clinical copy, and custom visual assets on this website belong to {CLINIC_INFO.name}. Any disputes arising out of the use of this website shall be subject to the exclusive jurisdiction of the courts in Hyderabad, Telangana, India.
            </p>
            <div className="pt-3">
              <Link
                href="/book"
                className="inline-flex items-center rounded-full bg-slate-900 dark:bg-gradient-to-r dark:from-[#e2a890] dark:to-[#f6d5c7] px-6 py-3 text-sm font-semibold text-white dark:text-slate-950 transition hover:bg-slate-800"
              >
                Proceed to Book Appointment
              </Link>
            </div>
          </article>
        </div>
      </section>
    </div>
  );
}
