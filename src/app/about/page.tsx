import Link from "next/link";
import { CheckCircle2, MapPin, Clock, Calendar, Phone } from "lucide-react";
import { CLINIC_INFO } from "@/data/clinicData";

export const metadata = {
  title: "About Dr. Vivek & Clinic | Dr. Vivek’s Skin & Hair Clinic",
  description:
    "Meet Dr. Kallem Vivek Reddy, MBBS, MD (Dermatology), and visit Dr. Vivek’s Skin & Hair Clinic at Sagar X Road, LB Nagar, Hyderabad.",
};

export default function AboutPage() {
  return (
    <div className="bg-[#faf8f5] dark:bg-[#070b14]">
      <section className="bg-[#0b101d] py-16 sm:py-24 text-white">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#e2a890] mb-3">
            About the Clinic
          </p>
          <h1 className="font-display text-4xl sm:text-6xl font-normal max-w-3xl">
            Evidence-based dermatology in LB Nagar
          </h1>
          <p className="mt-4 max-w-2xl text-base sm:text-lg text-slate-300">
            Led by {CLINIC_INFO.doctor.name}, combining clinical dermatology with precision laser and aesthetic care.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 space-y-16">
          <div className="grid gap-12 lg:grid-cols-12 items-center">
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-3xl border border-slate-200 dark:border-white/12 bg-[#0b101d] p-2 shadow-xl">
                <img
                  src={CLINIC_INFO.doctor.image}
                  alt={CLINIC_INFO.doctor.name}
                  className="aspect-[4/5] w-full rounded-2xl object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <h2 className="font-display text-3xl sm:text-5xl text-slate-900 dark:text-white">
                {CLINIC_INFO.doctor.name}
              </h2>
              <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
                {CLINIC_INFO.doctor.bio} Patients receive clear diagnoses, realistic expectations, and personalized medical or laser protocols without unnecessary procedures.
              </p>

              <div className="flex flex-wrap gap-2.5">
                {CLINIC_INFO.doctor.credentials.map((cred) => (
                  <span
                    key={cred}
                    className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 dark:border-white/12 bg-white dark:bg-[#101726] px-4 py-2 text-sm font-semibold text-slate-800 dark:text-slate-100"
                  >
                    <CheckCircle2 className="h-4 w-4 text-teal-600 dark:text-teal-400" aria-hidden="true" />
                    {cred}
                  </span>
                ))}
              </div>

              <div className="grid gap-4 sm:grid-cols-2 pt-2">
                <div className="rounded-2xl border border-slate-200 dark:border-white/12 bg-white dark:bg-[#101726] p-5">
                  <div className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-white mb-2">
                    <Clock className="h-4 w-4 text-teal-600 dark:text-teal-400" aria-hidden="true" />
                    <span>Clinic Hours</span>
                  </div>
                  <p className="text-sm font-medium text-slate-800 dark:text-slate-100">{CLINIC_INFO.timings.weekdays}</p>
                  <p className="text-xs text-slate-600 dark:text-slate-300 mb-2">{CLINIC_INFO.timings.weekdayHours}</p>
                  <p className="text-sm font-medium text-slate-800 dark:text-slate-100">{CLINIC_INFO.timings.sunday}</p>
                  <p className="text-xs text-slate-600 dark:text-slate-300">{CLINIC_INFO.timings.sundayHours}</p>
                </div>

                <div className="rounded-2xl border border-slate-200 dark:border-white/12 bg-white dark:bg-[#101726] p-5">
                  <div className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-white mb-2">
                    <MapPin className="h-4 w-4 text-[#c2785c] dark:text-[#e2a890]" aria-hidden="true" />
                    <span>Location</span>
                  </div>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {CLINIC_INFO.address.line1}
                    <br />
                    {CLINIC_INFO.address.line2}
                    <br />
                    {CLINIC_INFO.address.city}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Clinic Interior Showcase */}
          <div className="overflow-hidden rounded-3xl border border-slate-200 dark:border-white/12 bg-white dark:bg-[#101726] shadow-lg">
            <div className="grid lg:grid-cols-12 items-center">
              <div className="lg:col-span-7">
                <img
                  src={CLINIC_INFO.clinicImage}
                  alt="Dr. Vivek’s Skin & Hair Clinic interior reception and treatment suite"
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover"
                />
              </div>
              <div className="lg:col-span-5 p-8 sm:p-10 space-y-5">
                <p className="text-xs font-semibold uppercase tracking-widest text-teal-700 dark:text-teal-400">
                  The Space
                </p>
                <h3 className="font-display text-2xl sm:text-3xl text-slate-900 dark:text-white">
                  Designed for calm, sterile, private care
                </h3>
                <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  Located opposite Akshara International School at Sagar X Road, LB Nagar, our clinic houses dedicated consultation, laser, microneedling, and minor surgical procedure suites.
                </p>
                <div className="flex flex-wrap gap-3 pt-2">
                  <Link
                    href="/book"
                    className="inline-flex items-center gap-2 rounded-full bg-slate-900 dark:bg-gradient-to-r dark:from-[#e2a890] dark:to-[#f6d5c7] px-6 py-3 text-sm font-semibold text-white dark:text-slate-950 transition hover:bg-slate-800"
                  >
                    <Calendar className="h-4 w-4" aria-hidden="true" />
                    <span>Book Visit</span>
                  </Link>
                  <a
                    href={CLINIC_INFO.contact.phoneHref}
                    className="inline-flex items-center gap-2 rounded-full border border-slate-300 dark:border-white/20 px-6 py-3 text-sm font-semibold text-slate-800 dark:text-slate-100 transition hover:bg-slate-50 dark:hover:bg-white/10"
                  >
                    <Phone className="h-4 w-4 text-teal-600 dark:text-teal-400" aria-hidden="true" />
                    <span>{CLINIC_INFO.contact.phoneDisplay}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
