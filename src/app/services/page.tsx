import Link from "next/link";
import { Calendar, CheckCircle2, ArrowRight } from "lucide-react";
import { SERVICES } from "@/data/clinicData";
import { FloatingCard3D } from "@/components/FloatingCard3D";

export const metadata = {
  title: "Services & Treatments | Dr. Vivek’s Skin & Hair Clinic",
  description:
    "Medical dermatology, hair disorders, laser treatments, cosmetic dermatology, and minor skin surgery in LB Nagar, Hyderabad.",
};

export default function ServicesPage() {
  return (
    <div className="bg-[#faf8f5] dark:bg-[#070b14]">
      <section className="bg-[#0b101d] py-16 sm:py-24 text-white">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#e2a890] mb-3">
            Clinical & Aesthetic Care
          </p>
          <h1 className="font-display text-4xl sm:text-6xl font-normal max-w-3xl">
            Dermatology services tailored to your skin & hair
          </h1>
          <p className="mt-4 max-w-2xl text-base sm:text-lg text-slate-300">
            Every treatment begins with an in-person diagnostic evaluation by Dr. Kallem Vivek Reddy, MBBS, MD (Dermatology).
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 space-y-12">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service, idx) => (
              <div id={service.id} key={service.id}>
                <FloatingCard3D
                  title={service.title}
                  subtitle={service.description}
                  image={service.image}
                  badge={service.badge}
                  highlights={service.highlights}
                  floatVariant={idx % 2 === 0 ? "slow" : "delayed"}
                />
              </div>
            ))}
          </div>

          <div className="rounded-3xl border border-slate-200 dark:border-white/12 bg-white dark:bg-[#101726] p-8 sm:p-10 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-teal-700 dark:text-teal-400">
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                <span>Personalized Treatment Plans</span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl text-slate-900 dark:text-white">
                Not sure which treatment fits your concern?
              </h2>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
                Book a consultation so Dr. Vivek can examine your skin or hair and recommend a safe, evidence-based protocol.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                href="/book"
                className="inline-flex items-center gap-2 rounded-full bg-slate-900 dark:bg-gradient-to-r dark:from-[#e2a890] dark:to-[#f6d5c7] px-6 py-3.5 text-sm font-semibold text-white dark:text-slate-950 transition hover:bg-slate-800"
              >
                <Calendar className="h-4 w-4" aria-hidden="true" />
                <span>Book Slot</span>
              </Link>
              <Link
                href="/lasers"
                className="inline-flex items-center gap-2 rounded-full border border-slate-300 dark:border-white/20 px-6 py-3.5 text-sm font-semibold text-slate-800 dark:text-slate-100 transition hover:bg-slate-50 dark:hover:bg-white/10"
              >
                <span>Explore Lasers</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
