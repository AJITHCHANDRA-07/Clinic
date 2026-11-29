"use client";

import { useState } from "react";
import { Pause, Play, Sparkles } from "lucide-react";

const STRIP_ITEMS = [
  "Medical Dermatology",
  "Hair Disorders",
  "Q-Switched Nd:YAG Laser",
  "Fractional CO₂ Laser",
  "Diode Laser Hair Reduction",
  "Dermapen 4 Microneedling",
  "Cosmetic Dermatology",
  "Skin Surgery",
];

export function MarqueeStrip() {
  const [paused, setPaused] = useState(false);

  return (
    <div className="relative border-y border-white/10 bg-gradient-to-r from-[#0f172a] via-[#132a3a] to-[#0f172a] py-3.5 text-slate-100">
      <div className="flex items-center">
        <div className="overflow-hidden flex-1">
          <div className={`marquee-track ${paused ? "is-paused" : ""}`}>
            {[...STRIP_ITEMS, ...STRIP_ITEMS].map((item, idx) => (
              <span
                key={`${item}-${idx}`}
                className="inline-flex items-center gap-3 px-6 text-sm font-medium tracking-wide text-slate-200 whitespace-nowrap"
              >
                <Sparkles className="h-3.5 w-3.5 text-[#e2a890]" aria-hidden="true" />
                <span>{item}</span>
              </span>
            ))}
          </div>
        </div>
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-label={paused ? "Play scrolling specialties" : "Pause scrolling specialties"}
          className="mr-4 ml-2 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition hover:bg-white/20 cursor-pointer"
        >
          {paused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
        </button>
      </div>
    </div>
  );
}
