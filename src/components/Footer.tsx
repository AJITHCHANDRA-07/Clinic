import Link from "next/link";
import { MapPin, Phone, Mail, Clock, ShieldCheck } from "lucide-react";
import { CLINIC_INFO } from "@/data/clinicData";
import { FooterContactForm } from "@/components/FooterContactForm";

export function Footer() {
  return (
    <footer className="relative bg-[#060913] text-slate-200 pb-20 sm:pb-0">
      {/* Crisp visual divider separating body from footer */}
      <div
        aria-hidden="true"
        className="h-1 w-full bg-gradient-to-r from-teal-500 via-[#e2a890] to-sky-400"
      />

      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-3 space-y-3">
            <p className="text-xs font-bold uppercase tracking-wider text-[#f6d5c7]">
              {CLINIC_INFO.doctor.name}
            </p>
            <h2 className="font-display text-xl text-white">Skin &amp; Hair Clinic</h2>
            <p className="text-sm text-slate-400 leading-relaxed">
              {CLINIC_INFO.doctor.bio}
            </p>
            <div className="inline-flex items-center gap-2 rounded-full border border-teal-500/30 bg-teal-500/10 px-3 py-1 text-xs font-medium text-teal-300">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              MD Dermatology Led Care
            </div>
          </div>

          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-[#e2a890]">
              Navigation
            </h3>
            <ul className="space-y-2 text-sm text-slate-300">
              <li><Link href="/" className="hover:text-white transition">Home</Link></li>
              <li><Link href="/services" className="hover:text-white transition">Services &amp; Treatments</Link></li>
              <li><Link href="/lasers" className="hover:text-white transition">Lasers &amp; Technology</Link></li>
              <li><Link href="/about" className="hover:text-white transition">Meet Dr. Vivek</Link></li>
              <li><Link href="/book" className="hover:text-white transition">Book Appointment</Link></li>
              <li><Link href="/terms" className="hover:text-white transition">Terms &amp; Conditions</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-4">
            <div className="space-y-2">
              <h3 className="text-xs font-semibold uppercase tracking-widest text-[#e2a890]">
                Clinic Hours &amp; Location
              </h3>
              <div className="flex items-start gap-2 text-sm text-slate-300">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-teal-400" aria-hidden="true" />
                <div>
                  <p className="font-medium text-white">{CLINIC_INFO.timings.weekdays}</p>
                  <p className="text-xs text-slate-400">{CLINIC_INFO.timings.weekdayHours}</p>
                  <p className="mt-1 font-medium text-white">{CLINIC_INFO.timings.sunday}</p>
                  <p className="text-xs text-slate-400">{CLINIC_INFO.timings.sundayHours}</p>
                </div>
              </div>
            </div>

            <div className="space-y-2 text-sm text-slate-300">
              <a
                href={CLINIC_INFO.address.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-2 hover:text-white transition"
              >
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#e2a890]" aria-hidden="true" />
                <span className="text-xs leading-relaxed">
                  {CLINIC_INFO.address.line1} {CLINIC_INFO.address.line2}{" "}
                  {CLINIC_INFO.address.city}
                </span>
              </a>
              <a
                href={CLINIC_INFO.contact.phoneHref}
                className="flex items-center gap-2 hover:text-white transition"
              >
                <Phone className="h-4 w-4 shrink-0 text-teal-400" aria-hidden="true" />
                <span>+91 {CLINIC_INFO.contact.phoneDisplay}</span>
              </a>
              <a
                href={`mailto:${CLINIC_INFO.contact.email}`}
                className="flex items-center gap-2 hover:text-white transition"
              >
                <Mail className="h-4 w-4 shrink-0 text-teal-400" aria-hidden="true" />
                <span>{CLINIC_INFO.contact.email}</span>
              </a>
            </div>
          </div>

          {/* Right-side compact contact form */}
          <div className="lg:col-span-4">
            <FooterContactForm />
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} {CLINIC_INFO.name}. All rights reserved.</p>
          <div className="flex flex-wrap gap-5">
            <Link href="/terms" className="hover:text-white transition">
              Terms &amp; Conditions
            </Link>
            <Link href="/terms#privacy" className="hover:text-white transition">
              Privacy Policy
            </Link>
            <Link href="/terms#disclaimer" className="hover:text-white transition">
              Medical Disclaimer
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
