import Link from "next/link";
import {
  ArrowRight,
  Calendar,
  MapPin,
  Phone,
  Sparkles,
  CheckCircle2,
  ChevronDown,
  Shield,
} from "lucide-react";
import {
  CLINIC_INFO,
  SERVICES,
  LASERS,
  VISIT_STEPS,
  FAQS,
} from "@/data/clinicData";
import { ThreeHeroScene } from "@/components/ThreeHeroScene";
import { FloatingCard3D } from "@/components/FloatingCard3D";
import { MarqueeStrip } from "@/components/MarqueeStrip";
import { BeforeAfterSlider } from "@/components/BeforeAfterSlider";
import { BookingForm } from "@/components/BookingForm";

export default function HomePage() {
  return (
    <>
      {/* 3D HERO SECTION */}
      <section className="relative overflow-x-clip bg-[#0b101d] text-slate-50 pt-10 pb-16 sm:pt-20 sm:pb-28">
        {/* Lightweight GPU-friendly ambient radial glows */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(600px circle at 10% 10%, rgba(20, 184, 166, 0.14), transparent 60%), radial-gradient(520px circle at 90% 25%, rgba(226, 168, 144, 0.14), transparent 60%)",
          }}
        />

        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-[#f6d5c7] backdrop-blur-md">
              <Sparkles className="h-3.5 w-3.5 text-teal-400" aria-hidden="true" />
              <span>LB Nagar · Hyderabad</span>
            </div>

            <h1 className="font-display text-4xl font-normal leading-[1.06] text-white sm:text-6xl lg:text-[4.25rem]">
              Skin and hair care,{" "}
              <span className="bg-gradient-to-r from-[#f6d5c7] via-[#e2a890] to-teal-300 bg-clip-text text-transparent">
                guided by a dermatologist
              </span>
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
              Medical dermatology, precision lasers and cosmetic treatments in LB Nagar, with{" "}
              <strong className="font-semibold text-white">
                {CLINIC_INFO.doctor.name}, MBBS, MD (Dermatology)
              </strong>
              .
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/book"
                className="inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#e2a890] to-[#f6d5c7] px-7 py-3.5 text-sm sm:text-base font-semibold text-slate-950 shadow-lg shadow-[#e2a890]/25 transition hover:-translate-y-0.5 hover:shadow-[#e2a890]/40"
              >
                <Calendar className="h-4 w-4" aria-hidden="true" />
                <span>Book Appointment</span>
              </Link>
              <Link
                href="/lasers"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/5 px-7 py-3.5 text-sm sm:text-base font-medium text-white backdrop-blur-sm transition hover:bg-white/10"
              >
                <span>Explore Lasers</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="flex flex-wrap gap-2.5 pt-4">
              {["Laser Specialist", "Hair Disorders", "Acne Scars", "Pigmentation"].map(
                (tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-white/12 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-slate-300"
                  >
                    {tag}
                  </span>
                )
              )}
            </div>
          </div>

          {/* 3D WebGL Canvas + Floating Glass Cards */}
          <div className="relative lg:col-span-5 heavy-3d-section">
            <ThreeHeroScene />

            {/* Floating Card 1 */}
            <div className="animate-float-slow pointer-events-none absolute left-0 top-6 hidden rounded-2xl border border-white/20 bg-[#141c2f]/80 px-4 py-3 backdrop-blur-xl shadow-xl sm:block">
              <p className="text-xs font-semibold text-[#f6d5c7]">Q-Switched Nd:YAG</p>
              <p className="text-[11px] text-slate-300">Pigmentation & tattoos</p>
            </div>

            {/* Floating Card 2 */}
            <div className="animate-float-delayed pointer-events-none absolute -right-2 top-1/2 hidden rounded-2xl border border-white/20 bg-[#141c2f]/80 px-4 py-3 backdrop-blur-xl shadow-xl sm:block">
              <p className="text-xs font-semibold text-teal-300">Fractional CO₂</p>
              <p className="text-[11px] text-slate-300">Scars & resurfacing</p>
            </div>

            {/* Floating Card 3 */}
            <div className="animate-float-third pointer-events-none absolute bottom-6 left-6 hidden rounded-2xl border border-white/20 bg-[#141c2f]/80 px-4 py-3 backdrop-blur-xl shadow-xl sm:block">
              <p className="text-xs font-semibold text-sky-300">Diode Laser</p>
              <p className="text-[11px] text-slate-300">Hair reduction</p>
            </div>

            {/* Mobile Floating Laser Cards Row */}
            <div className="mt-3 grid grid-cols-3 gap-2 sm:hidden">
              <div className="rounded-2xl border border-white/15 bg-[#141c2f]/90 p-3 text-center">
                <p className="text-[11px] font-semibold text-[#f6d5c7]">Nd:YAG</p>
                <p className="mt-0.5 text-[10px] text-slate-300">Pigmentation</p>
              </div>
              <div className="rounded-2xl border border-white/15 bg-[#141c2f]/90 p-3 text-center">
                <p className="text-[11px] font-semibold text-teal-300">CO₂ Laser</p>
                <p className="mt-0.5 text-[10px] text-slate-300">Acne Scars</p>
              </div>
              <div className="rounded-2xl border border-white/15 bg-[#141c2f]/90 p-3 text-center">
                <p className="text-[11px] font-semibold text-sky-300">Diode</p>
                <p className="mt-0.5 text-[10px] text-slate-300">Hair Reduction</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <MarqueeStrip />

      {/* FLOATING 3D BENTO SERVICES */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end mb-12">
            <div className="max-w-xl">
              <p className="text-xs font-semibold uppercase tracking-widest text-teal-700 mb-2">
                Clinical Specialties
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-normal text-slate-900">
                Everything your skin and hair need
              </h2>
              <p className="mt-3 text-base text-slate-600">
                Five core dermatology services, all led personally by Dr. Kallem Vivek Reddy.
              </p>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-sm font-semibold text-teal-700 hover:text-teal-900 transition"
            >
              <span>View all treatments</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-6">
            {SERVICES.map((service, index) => (
              <div
                key={service.id}
                className={
                  service.featured ? "md:col-span-3" : "md:col-span-2"
                }
              >
                <FloatingCard3D
                  title={service.title}
                  subtitle={service.subtitle}
                  image={service.image}
                  badge={service.badge}
                  highlights={service.highlights}
                  href={`/services#${service.id}`}
                  priority={index === 0}
                  floatVariant={
                    index === 0
                      ? "slow"
                      : index === 1
                      ? "delayed"
                      : "none"
                  }
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BEFORE & AFTER ILLUSTRATION SLIDER */}
      <section className="pb-20 sm:pb-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mx-auto max-w-2xl text-center mb-10">
            <p className="text-xs font-semibold uppercase tracking-widest text-teal-700 mb-2">
              Visual Guide
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-normal text-slate-900">
              Drag to see the difference
            </h2>
            <p className="mt-2 text-slate-600">
              An interactive illustration of how targeted dermatology care evens tone and clears marks.
            </p>
          </div>
          <BeforeAfterSlider />
        </div>
      </section>

      {/* LASER PLATFORMS (DARK 3D SECTION) */}
      <section className="relative overflow-hidden bg-[#0b101d] py-20 sm:py-28 text-slate-100">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-0 h-[360px] w-[620px] -translate-x-1/2 rounded-full bg-teal-500/10 blur-[120px]"
        />
        <div className="mx-auto max-w-7xl px-5 sm:px-8 relative">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end mb-12">
            <div className="max-w-xl">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#e2a890] mb-2">
                Laser & Microneedling Suite
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-normal text-white">
                Advanced laser treatments
              </h2>
              <p className="mt-3 text-slate-300">
                Your doctor matches the right medical device to your concern after examining you.
              </p>
            </div>
            <Link
              href="/lasers"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#f6d5c7] hover:text-white transition"
            >
              <span>Compare all 4 devices</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {LASERS.map((laser, idx) => (
              <FloatingCard3D
                key={laser.id}
                title={laser.name}
                subtitle={laser.subtitle}
                image={laser.image}
                badge={laser.wavelengthOrTech}
                highlights={laser.indications}
                href={`/lasers#${laser.id}`}
                dark
                floatVariant={idx % 2 === 0 ? "slow" : "delayed"}
              />
            ))}
          </div>
        </div>
      </section>

      {/* MEET DR. VIVEK */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="perspective-stage">
              <div className="card-3d relative overflow-hidden rounded-[2.5rem] border border-slate-200 bg-[#0b101d] p-2 shadow-2xl">
                <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem]">
                  <img
                    src={CLINIC_INFO.doctor.image}
                    alt={CLINIC_INFO.doctor.name}
                    width={800}
                    height={1000}
                    decoding="async"
                    loading="eager"
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-transparent p-6 text-white">
                    <p className="font-display text-2xl">{CLINIC_INFO.doctor.name}</p>
                    <p className="text-xs font-medium tracking-wider uppercase text-[#f6d5c7]">
                      MBBS, MD (Dermatology)
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <p className="text-xs font-semibold uppercase tracking-widest text-teal-700">
              Lead Consultant
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-normal text-slate-900">
              Meet {CLINIC_INFO.doctor.name}
            </h2>
            <p className="text-base sm:text-lg leading-relaxed text-slate-600">
              {CLINIC_INFO.doctor.bio}
            </p>

            <div className="flex flex-wrap gap-2.5">
              {CLINIC_INFO.doctor.credentials.map((cred) => (
                <span
                  key={cred}
                  className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-800 shadow-xs"
                >
                  <CheckCircle2 className="h-4 w-4 text-teal-600" aria-hidden="true" />
                  {cred}
                </span>
              ))}
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-3">
              <div>
                <p className="font-semibold text-slate-900">{CLINIC_INFO.timings.weekdays}</p>
                <p className="text-sm text-slate-600">{CLINIC_INFO.timings.weekdayHours}</p>
              </div>
              <div className="border-t border-slate-100 pt-3">
                <p className="font-semibold text-slate-900">{CLINIC_INFO.timings.sunday}</p>
                <p className="text-sm text-slate-600">{CLINIC_INFO.timings.sundayHours}</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/book"
                className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-slate-800"
              >
                <Calendar className="h-4 w-4" aria-hidden="true" />
                <span>Book Consultation</span>
              </Link>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3.5 text-sm font-semibold text-slate-800 transition hover:bg-slate-50"
              >
                <span>Tour the Clinic</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* HOW YOUR VISIT WORKS */}
      <section className="border-y border-slate-200/80 bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-xl mb-12">
            <p className="text-xs font-semibold uppercase tracking-widest text-teal-700 mb-2">
              Patient Journey
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-normal text-slate-900">
              How your visit works
            </h2>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {VISIT_STEPS.map((item) => (
              <div
                key={item.step}
                className="scroll-reveal rounded-3xl border border-slate-200 bg-[#faf8f5] p-6 transition hover:-translate-y-1 hover:shadow-md"
              >
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-full border-2 border-teal-600 bg-white text-sm font-bold text-teal-700">
                  {item.step}
                </span>
                <h3 className="font-display mt-5 text-xl text-slate-900">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQS */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          <div className="text-center mb-10">
            <p className="text-xs font-semibold uppercase tracking-widest text-teal-700 mb-2">
              Questions
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-normal text-slate-900">
              Common questions
            </h2>
          </div>

          <div className="space-y-3">
            {FAQS.map((faq) => (
              <details
                key={faq.question}
                className="group rounded-2xl border border-slate-200 bg-white transition open:border-teal-500/60 open:shadow-md"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-5 font-semibold text-slate-900">
                  <span>{faq.question}</span>
                  <ChevronDown
                    className="h-5 w-5 shrink-0 text-teal-600 transition-transform duration-300 group-open:rotate-180"
                    aria-hidden="true"
                  />
                </summary>
                <p className="px-6 pb-5 text-sm leading-relaxed text-slate-600">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* BOOKING & CLINIC LOCATION */}
      <section className="bg-[#0b101d] py-20 sm:py-28 text-slate-100">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-10 lg:grid-cols-12 items-start">
            <div className="lg:col-span-6">
              <BookingForm />
            </div>

            <div className="lg:col-span-6 space-y-6">
              <div className="overflow-hidden rounded-3xl border border-white/12 bg-[#141c2f]">
                <div className="relative aspect-[16/9] w-full">
                  <img
                    src={CLINIC_INFO.clinicImage}
                    alt="Dr. Vivek’s Skin & Hair Clinic reception and lounge"
                    width={1200}
                    height={675}
                    decoding="async"
                    loading="eager"
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#141c2f] via-transparent to-transparent" />
                  <span className="absolute bottom-4 left-5 rounded-full border border-white/20 bg-black/50 px-3.5 py-1 text-xs font-medium text-[#f6d5c7] backdrop-blur-md">
                    Sagar X Road, LB Nagar
                  </span>
                </div>
                <div className="p-7 space-y-4">
                  <h3 className="font-display text-2xl text-white">{CLINIC_INFO.name}</h3>
                  <p className="text-sm leading-relaxed text-slate-300">
                    {CLINIC_INFO.address.line1}
                    <br />
                    {CLINIC_INFO.address.line2}
                    <br />
                    {CLINIC_INFO.address.city}
                  </p>
                  <div className="flex flex-wrap gap-3 pt-1">
                    <a
                      href={CLINIC_INFO.address.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-white/10 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white/20"
                    >
                      <MapPin className="h-4 w-4 text-[#e2a890]" aria-hidden="true" />
                      <span>Get Directions</span>
                    </a>
                    <a
                      href={CLINIC_INFO.contact.phoneHref}
                      className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white/10"
                    >
                      <Phone className="h-4 w-4 text-teal-400" aria-hidden="true" />
                      <span>Call {CLINIC_INFO.contact.phoneDisplay}</span>
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 p-5 text-xs text-slate-300 leading-relaxed">
                <Shield className="h-5 w-5 shrink-0 text-teal-400" aria-hidden="true" />
                <p>
                  By booking a consultation, you acknowledge our{" "}
                  <Link href="/terms" className="underline text-[#f6d5c7] hover:text-white">
                    Terms & Conditions
                  </Link>{" "}
                  and{" "}
                  <Link href="/terms#disclaimer" className="underline text-[#f6d5c7] hover:text-white">
                    Medical Disclaimer
                  </Link>
                  . All treatments are prescribed after an in-person clinical evaluation.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
