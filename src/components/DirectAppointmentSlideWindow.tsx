"use client";

import { useState, useEffect } from "react";
import { Calendar, ArrowRight, X, MessageCircle, Clock } from "lucide-react";
import { CLINIC_INFO } from "@/data/clinicData";

const TIME_SLOTS = [
  "Morning (10:00 am – 1:30 pm)",
  "Evening (5:30 pm – 8:30 pm)",
  "Sunday Prior Appt (11:30 am – 1:30 pm)",
];

export function DirectAppointmentSlideWindow() {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [problem, setProblem] = useState("");
  const [timeSlot, setTimeSlot] = useState(TIME_SLOTS[0]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    const msg = [
      "Hello, I would like to book a DIRECT appointment at Dr. Vivek’s Skin & Hair Clinic.",
      `Name: ${name.trim()}`,
      `Mobile: ${phone.trim()}`,
      `Problem: ${problem.trim() || "Skin / Hair Consultation"}`,
      `Preferred Slot: ${timeSlot}`,
    ].join("\n");

    window.open(
      `https://wa.me/${CLINIC_INFO.contact.whatsappNumber}?text=${encodeURIComponent(msg)}`,
      "_blank",
      "noopener,noreferrer"
    );
    setOpen(false);
  };

  return (
    <>
      <div className="space-y-4">
        {/* Hero Consultation Suite Image Card */}
        <div className="group relative overflow-hidden rounded-3xl border border-white/15 bg-[#141c2f] shadow-2xl">
          <div className="relative aspect-[4/3] w-full overflow-hidden">
            <img
              src="/images/clinic-interior.jpg"
              alt="Dr. Vivek’s Skin & Hair Clinic consultation suite at Sagar X Road, LB Nagar"
              width={1200}
              height={900}
              decoding="async"
              loading="eager"
              fetchPriority="high"
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#0b101d]/90 via-[#0b101d]/20 to-transparent"
            />
            <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between gap-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-teal-300">
                  1-on-1 Dermatology Consultation
                </p>
                <p className="font-display mt-0.5 text-lg sm:text-xl text-white">
                  Dr. Kallem Vivek Reddy, MD
                </p>
                <p className="text-xs text-slate-300">
                  Clear clinical diagnosis &amp; visual treatment planning
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Animated Slide-Window Trigger Button */}
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="cta-slide-btn group relative flex w-full items-center justify-between overflow-hidden rounded-2xl bg-gradient-to-r from-[#e2a890] via-[#f6d5c7] to-teal-300 px-5 py-4 text-left text-slate-950 shadow-lg shadow-[#e2a890]/25 transition hover:-translate-y-0.5 hover:shadow-[#e2a890]/40 cursor-pointer"
        >
          <span
            aria-hidden="true"
            className="cta-shimmer pointer-events-none absolute inset-0"
          />
          <span className="relative flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-950/10 text-slate-950">
              <Calendar className="h-5 w-5" aria-hidden="true" />
            </span>
            <span>
              <span className="block text-sm sm:text-base font-bold leading-tight">
                Book Direct Appointment
              </span>
              <span className="block text-[11px] font-medium text-slate-800">
                Instant slide-window booking · Choose your time slot
              </span>
            </span>
          </span>
          <span className="cta-arrow-nudge relative flex h-9 w-9 items-center justify-center rounded-full bg-slate-950 text-[#f6d5c7]">
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </span>
        </button>
      </div>

      {/* Slide-Over Window (Drawer) */}
      {open && (
        <div
          className="fixed inset-0 z-[80] flex justify-end bg-black/65 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="slide-booking-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setOpen(false);
          }}
        >
          <div className="slide-drawer-panel relative flex h-full w-full max-w-md flex-col justify-between overflow-y-auto border-l border-white/15 bg-[#0b101d] p-6 sm:p-8 text-slate-100 shadow-2xl">
            <div>
              <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-5">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-[#e2a890]">
                    Direct Appointment
                  </p>
                  <h2
                    id="slide-booking-title"
                    className="font-display mt-1 text-2xl text-white"
                  >
                    Reserve Your Slot
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close appointment drawer"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-slate-300 transition hover:bg-white/15 hover:text-white cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div>
                  <label
                    htmlFor="slide-name"
                    className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5"
                  >
                    Patient Name
                  </label>
                  <input
                    id="slide-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your full name"
                    className="w-full rounded-xl border border-white/20 bg-white/5 px-4 py-3 text-base text-white placeholder:text-slate-500"
                  />
                </div>

                <div>
                  <label
                    htmlFor="slide-phone"
                    className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5"
                  >
                    Mobile Number
                  </label>
                  <input
                    id="slide-phone"
                    type="tel"
                    inputMode="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                    className="w-full rounded-xl border border-white/20 bg-white/5 px-4 py-3 text-base text-white placeholder:text-slate-500"
                  />
                </div>

                <div>
                  <label
                    htmlFor="slide-problem"
                    className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5"
                  >
                    Skin / Hair Problem
                  </label>
                  <input
                    id="slide-problem"
                    type="text"
                    required
                    value={problem}
                    onChange={(e) => setProblem(e.target.value)}
                    placeholder="e.g. Acne scars, hair fall, pigmentation"
                    className="w-full rounded-xl border border-white/20 bg-white/5 px-4 py-3 text-base text-white placeholder:text-slate-500"
                  />
                </div>

                <div>
                  <label
                    htmlFor="slide-slot"
                    className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5"
                  >
                    Preferred Time Slot
                  </label>
                  <div className="relative">
                    <Clock
                      className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-teal-400"
                      aria-hidden="true"
                    />
                    <select
                      id="slide-slot"
                      value={timeSlot}
                      onChange={(e) => setTimeSlot(e.target.value)}
                      className="w-full rounded-xl border border-white/20 bg-[#141c2f] pl-10 pr-4 py-3 text-base text-white"
                    >
                      {TIME_SLOTS.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <button
                  type="submit"
                  className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#e2a890] to-[#f6d5c7] px-6 py-3.5 text-sm font-bold text-slate-950 shadow-lg transition hover:brightness-105 cursor-pointer"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Confirm via WhatsApp</span>
                </button>
              </form>
            </div>

            <p className="mt-6 border-t border-white/10 pt-4 text-xs text-slate-400">
              {CLINIC_INFO.address.line1} {CLINIC_INFO.address.line2}{" "}
              {CLINIC_INFO.address.city}
            </p>
          </div>
        </div>
      )}
    </>
  );
}
