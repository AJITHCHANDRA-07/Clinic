"use client";

import { useState } from "react";
import { MoveHorizontal } from "lucide-react";

export function BeforeAfterSlider() {
  const [percent, setPercent] = useState(50);

  return (
    <div className="mx-auto max-w-3xl">
      <div className="relative aspect-[16/9] w-full overflow-hidden rounded-3xl border border-slate-200 bg-slate-900 shadow-xl select-none">
        {/* Before Layer (Illustration) */}
        <svg
          viewBox="0 0 800 450"
          preserveAspectRatio="xMidYMid slice"
          className="absolute inset-0 h-full w-full"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="skinBefore" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#d99a82" />
              <stop offset="100%" stopColor="#c47e65" />
            </linearGradient>
          </defs>
          <rect width="800" height="450" fill="url(#skinBefore)" />
          <g fill="#9a503b" opacity="0.72">
            <circle cx="160" cy="120" r="14" />
            <circle cx="290" cy="295" r="20" />
            <circle cx="470" cy="145" r="13" />
            <circle cx="620" cy="315" r="17" />
            <circle cx="695" cy="115" r="11" />
            <circle cx="230" cy="375" r="10" />
            <circle cx="555" cy="75" r="9" />
          </g>
          <g fill="#7c3a27" opacity="0.48">
            <circle cx="380" cy="230" r="6" />
            <circle cx="110" cy="260" r="7" />
            <circle cx="520" cy="385" r="6" />
            <circle cx="660" cy="215" r="5" />
          </g>
        </svg>

        {/* After Layer (Illustration) */}
        <svg
          viewBox="0 0 800 450"
          preserveAspectRatio="xMidYMid slice"
          className="absolute inset-0 h-full w-full"
          style={{ clipPath: `inset(0 ${100 - percent}% 0 0)` }}
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="skinAfter" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#f8d4c4" />
              <stop offset="100%" stopColor="#eec0ad" />
            </linearGradient>
          </defs>
          <rect width="800" height="450" fill="url(#skinAfter)" />
        </svg>

        {/* Labels */}
        <span className="pointer-events-none absolute bottom-4 left-4 rounded-full bg-slate-950/75 px-3.5 py-1 text-xs font-semibold text-white backdrop-blur-md">
          After Protocol
        </span>
        <span className="pointer-events-none absolute bottom-4 right-4 rounded-full bg-slate-950/75 px-3.5 py-1 text-xs font-semibold text-white backdrop-blur-md">
          Before
        </span>

        {/* Divider Handle */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 w-0.5 bg-white shadow-[0_0_16px_rgba(255,255,255,0.9)]"
          style={{ left: `${percent}%` }}
        >
          <div className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-teal-700 shadow-lg">
            <MoveHorizontal className="h-5 w-5" />
          </div>
        </div>

        {/* Accessible Range Input */}
        <input
          type="range"
          min={0}
          max={100}
          value={percent}
          onChange={(e) => setPercent(Number(e.target.value))}
          aria-label="Compare before and after illustration"
          className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
        />
      </div>
      <p className="mt-3 text-center text-xs text-slate-500">
        Illustration only. Clinical outcomes vary by skin type and condition; Dr. Kallem Vivek Reddy advises after examination.
      </p>
    </div>
  );
}
