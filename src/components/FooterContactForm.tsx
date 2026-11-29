"use client";

import { useState } from "react";
import { Send } from "lucide-react";
import { CLINIC_INFO } from "@/data/clinicData";

const FOOTER_SLOTS = [
  "10:00 am – 1:30 pm (Morning)",
  "5:30 pm – 8:30 pm (Evening)",
  "11:30 am – 1:30 pm (Sunday Prior Appt)",
];

export function FooterContactForm() {
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [problem, setProblem] = useState("");
  const [slot, setSlot] = useState(FOOTER_SLOTS[0]);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !mobile.trim()) return;

    const text = [
      "Quick Contact / Appointment Request:",
      `Name: ${name.trim()}`,
      `Mobile: ${mobile.trim()}`,
      `Problem: ${problem.trim() || "General Consultation"}`,
      `Time Slot: ${slot}`,
    ].join("\n");

    window.open(
      `https://wa.me/${CLINIC_INFO.contact.whatsappNumber}?text=${encodeURIComponent(text)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-white/12 bg-[#0f1628] p-5 space-y-3 shadow-lg"
    >
      <h3 className="text-xs font-semibold uppercase tracking-widest text-[#e2a890]">
        Quick Contact & Slot
      </h3>
      <div className="grid gap-2.5 sm:grid-cols-2">
        <input
          type="text"
          required
          aria-label="Your Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Name"
          className="w-full rounded-xl border border-white/15 bg-white/5 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-400"
        />
        <input
          type="tel"
          inputMode="tel"
          required
          aria-label="Mobile Number"
          value={mobile}
          onChange={(e) => setMobile(e.target.value)}
          placeholder="Mobile Number"
          className="w-full rounded-xl border border-white/15 bg-white/5 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-400"
        />
      </div>
      <input
        type="text"
        required
        aria-label="Skin or Hair Problem"
        value={problem}
        onChange={(e) => setProblem(e.target.value)}
        placeholder="Problem (e.g. Acne, Hair Fall, Laser)"
        className="w-full rounded-xl border border-white/15 bg-white/5 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-400"
      />
      <select
        aria-label="Preferred Time Slot"
        value={slot}
        onChange={(e) => setSlot(e.target.value)}
        className="w-full rounded-xl border border-white/15 bg-[#090e1a] px-3.5 py-2.5 text-sm text-white"
      >
        {FOOTER_SLOTS.map((item) => (
          <option key={item} value={item}>
            {item}
          </option>
        ))}
      </select>
      <button
        type="submit"
        className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#e2a890] to-[#f6d5c7] px-4 py-2.5 text-sm font-semibold text-slate-950 transition hover:brightness-105 cursor-pointer"
      >
        <Send className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Send Request</span>
      </button>
    </form>
  );
}
