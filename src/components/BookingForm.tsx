"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import { MessageCircle, AlertCircle, CheckCircle2 } from "lucide-react";
import { CLINIC_INFO } from "@/data/clinicData";

const CONCERNS = [
  "Skin concern (Acne, Eczema, Rash)",
  "Hair concern (Hair fall, Scalp care)",
  "Laser treatment",
  "Acne scars (Fractional CO₂ / Dermapen 4)",
  "Pigmentation or tattoo removal (Q-Switched Nd:YAG)",
  "Laser hair reduction (Diode Laser)",
  "Cosmetic dermatology / Skin surgery",
];

export function BookingForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [concern, setConcern] = useState(CONCERNS[0]);
  const [agreedTerms, setAgreedTerms] = useState(false);
  const [liveMessage, setLiveMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const nameRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);
  const termsRef = useRef<HTMLInputElement>(null);

  const syncAria = (el: HTMLInputElement | HTMLSelectElement | null, announce = false) => {
    if (!el) return;
    const isInvalid = !el.validity.valid;
    el.setAttribute("aria-invalid", isInvalid ? "true" : "false");

    const errorId = el.dataset.error;
    if (errorId) {
      const existing = (el.getAttribute("aria-describedby") || "")
        .split(/\s+/)
        .filter((id) => id && id !== errorId);
      if (isInvalid) existing.push(errorId);
      if (existing.length) el.setAttribute("aria-describedby", existing.join(" "));
      else el.removeAttribute("aria-describedby");

      if (isInvalid && announce) {
        const errEl = document.getElementById(errorId);
        if (errEl) setLiveMessage(errEl.textContent || "Please check this field.");
      } else if (!isInvalid) {
        setLiveMessage("");
      }
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;

    if (!form.checkValidity()) {
      [nameRef.current, phoneRef.current, termsRef.current].forEach((el) => {
        if (el && !el.validity.valid) {
          el.classList.add("user-invalid-fallback");
          syncAria(el, false);
        }
      });
      const firstInvalid = form.querySelector<HTMLElement>(":invalid");
      firstInvalid?.focus();
      setLiveMessage("Please complete all required fields before requesting an appointment.");
      return;
    }

    const message = [
      "Hello, I would like to book an appointment at Dr. Vivek’s Skin & Hair Clinic.",
      `Name: ${name.trim()}`,
      `Phone: ${phone.trim()}`,
      `Concern: ${concern}`,
    ].join("\n");

    setSubmitted(true);
    setLiveMessage("Opening WhatsApp with your appointment request.");
    window.open(
      `https://wa.me/${CLINIC_INFO.contact.whatsappNumber}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-3xl border border-white/12 bg-[#141c2f] p-7 sm:p-9 text-slate-100 shadow-2xl"
    >
      <div aria-live="polite" className="visually-hidden">
        {liveMessage}
      </div>

      <h3 className="font-display text-2xl text-white">Request Consultation</h3>
      <p className="mt-1 text-sm text-slate-400">
        Send your details directly via WhatsApp to confirm your slot.
      </p>

      <div className="mt-6 space-y-5">
        <div>
          <label htmlFor="patient-name" className="block text-sm font-medium text-slate-200 mb-1.5">
            Full Name
          </label>
          <input
            ref={nameRef}
            id="patient-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            minLength={2}
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              syncAria(e.currentTarget, false);
            }}
            onBlur={(e) => syncAria(e.currentTarget, true)}
            aria-invalid="false"
            data-error="patient-name-error"
            placeholder="Enter your full name"
            className="form-field-input w-full rounded-xl border border-white/20 bg-white/5 px-4 py-3 text-base text-white placeholder:text-slate-500"
          />
          <div id="patient-name-error" className="field-error-msg">
            <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Please enter your full name (at least 2 characters).</span>
          </div>
        </div>

        <div>
          <label htmlFor="patient-phone" className="block text-sm font-medium text-slate-200 mb-1.5">
            Mobile Number
          </label>
          <span id="phone-hint" className="block text-xs text-slate-400 mb-1.5">
            10-digit Indian mobile number (e.g. 9876543210)
          </span>
          <input
            ref={phoneRef}
            id="patient-phone"
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            required
            pattern="[0-9+\-\s]{10,15}"
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value);
              syncAria(e.currentTarget, false);
            }}
            onBlur={(e) => syncAria(e.currentTarget, true)}
            aria-invalid="false"
            aria-describedby="phone-hint"
            data-error="patient-phone-error"
            placeholder="+91 98765 43210"
            className="form-field-input w-full rounded-xl border border-white/20 bg-white/5 px-4 py-3 text-base text-white placeholder:text-slate-500"
          />
          <div id="patient-phone-error" className="field-error-msg">
            <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Please enter a valid 10-digit mobile number.</span>
          </div>
        </div>

        <div>
          <label htmlFor="patient-concern" className="block text-sm font-medium text-slate-200 mb-1.5">
            Primary Concern
          </label>
          <select
            id="patient-concern"
            name="concern"
            value={concern}
            onChange={(e) => setConcern(e.target.value)}
            className="w-full rounded-xl border border-white/20 bg-[#0b101d] px-4 py-3 text-base text-white"
          >
            {CONCERNS.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        <div className="pt-1">
          <label className="flex items-start gap-3 cursor-pointer text-xs text-slate-300 leading-relaxed">
            <input
              ref={termsRef}
              id="agree-terms"
              type="checkbox"
              required
              checked={agreedTerms}
              onChange={(e) => {
                setAgreedTerms(e.target.checked);
                syncAria(e.currentTarget, true);
              }}
              aria-invalid="false"
              data-error="agree-terms-error"
              className="mt-0.5 h-4 w-4 rounded border-white/30 bg-white/10 text-teal-500"
            />
            <span>
              I agree to the{" "}
              <Link href="/terms" className="underline text-[#f6d5c7] hover:text-white">
                Terms & Conditions
              </Link>{" "}
              and{" "}
              <Link href="/terms#privacy" className="underline text-[#f6d5c7] hover:text-white">
                Privacy Notice
              </Link>{" "}
              for appointment scheduling via WhatsApp.
            </span>
          </label>
          <div id="agree-terms-error" className="field-error-msg">
            <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Please accept the Terms & Conditions to proceed.</span>
          </div>
        </div>
      </div>

      <button
        type="submit"
        className="mt-7 flex w-full items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#e2a890] to-[#f6d5c7] px-6 py-3.5 text-base font-semibold text-slate-950 shadow-lg shadow-[#e2a890]/20 transition hover:-translate-y-0.5 hover:shadow-[#e2a890]/35 cursor-pointer"
      >
        <MessageCircle className="h-5 w-5" aria-hidden="true" />
        <span>Request Appointment on WhatsApp</span>
      </button>

      {submitted && (
        <div className="mt-4 flex items-center gap-2 rounded-xl border border-teal-500/30 bg-teal-500/10 px-4 py-3 text-xs text-teal-200">
          <CheckCircle2 className="h-4 w-4 shrink-0 text-teal-400" aria-hidden="true" />
          <span>WhatsApp window opened. Our clinic desk will confirm your slot shortly.</span>
        </div>
      )}
    </form>
  );
}
