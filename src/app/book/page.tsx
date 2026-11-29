import { MapPin, Phone, Mail, Clock, CheckCircle2 } from "lucide-react";
import { CLINIC_INFO } from "@/data/clinicData";
import { BookingForm } from "@/components/BookingForm";

export const metadata = {
  title: "Book Appointment | Dr. Vivek’s Skin & Hair Clinic",
  description:
    "Schedule a dermatology, hair, or laser consultation with Dr. Kallem Vivek Reddy in LB Nagar, Hyderabad.",
};

export default function BookPage() {
  return (
    <div className="bg-[#0b101d] text-slate-100 min-h-screen">
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#e2a890] mb-3">
              Appointments & Directions
            </p>
            <h1 className="font-display text-4xl sm:text-6xl font-normal text-white">
              Book your consultation
            </h1>
            <p className="mt-4 text-base sm:text-lg text-slate-300">
              Submit your concern below to open WhatsApp directly with our clinic desk, or call us during clinic hours.
            </p>
          </div>

          <div className="grid gap-10 lg:grid-cols-12 items-start">
            <div className="lg:col-span-6">
              <BookingForm />
            </div>

            <div className="lg:col-span-6 space-y-6">
              <div className="rounded-3xl border border-white/12 bg-[#141c2f] p-7 space-y-5">
                <h2 className="font-display text-2xl text-white">Clinic Details</h2>

                <div className="space-y-4 text-sm text-slate-300">
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#e2a890]" aria-hidden="true" />
                    <div>
                      <p className="font-semibold text-white">Address</p>
                      <p className="mt-0.5 leading-relaxed">
                        {CLINIC_INFO.address.line1} {CLINIC_INFO.address.line2}{" "}
                        {CLINIC_INFO.address.city}
                      </p>
                      <a
                        href={CLINIC_INFO.address.mapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2 inline-block text-xs font-semibold text-teal-400 hover:text-teal-300 underline"
                      >
                        Open in Google Maps →
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="mt-0.5 h-5 w-5 shrink-0 text-teal-400" aria-hidden="true" />
                    <div>
                      <p className="font-semibold text-white">Timings</p>
                      <p className="mt-0.5">
                        {CLINIC_INFO.timings.weekdays}: {CLINIC_INFO.timings.weekdayHours}
                      </p>
                      <p>
                        {CLINIC_INFO.timings.sunday}: {CLINIC_INFO.timings.sundayHours}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone className="mt-0.5 h-5 w-5 shrink-0 text-teal-400" aria-hidden="true" />
                    <div>
                      <p className="font-semibold text-white">Phone / WhatsApp</p>
                      <a
                        href={CLINIC_INFO.contact.phoneHref}
                        className="mt-0.5 inline-block hover:text-white"
                      >
                        +91 {CLINIC_INFO.contact.phoneDisplay}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Mail className="mt-0.5 h-5 w-5 shrink-0 text-teal-400" aria-hidden="true" />
                    <div>
                      <p className="font-semibold text-white">Email</p>
                      <a
                        href={`mailto:${CLINIC_INFO.contact.email}`}
                        className="mt-0.5 inline-block hover:text-white"
                      >
                        {CLINIC_INFO.contact.email}
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="rounded-3xl border border-white/12 bg-[#141c2f] p-7 space-y-3">
                <h3 className="font-display text-xl text-white">Before Your Visit</h3>
                <ul className="space-y-2.5 text-sm text-slate-300">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-400" aria-hidden="true" />
                    <span>Carry any previous prescriptions, lab reports, or skincare products you currently use.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-400" aria-hidden="true" />
                    <span>For facial laser or peel assessments, arrive with a clean face free of heavy makeup.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-400" aria-hidden="true" />
                    <span>Sunday consultations (11:30 am – 1:30 pm) require prior appointment confirmation.</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
