"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

interface FloatingCard3DProps {
  title: string;
  subtitle: string;
  image: string;
  badge?: string;
  highlights?: string[];
  href?: string;
  dark?: boolean;
  floatVariant?: "slow" | "delayed" | "third" | "none";
  className?: string;
  priority?: boolean;
}

export function FloatingCard3D({
  title,
  subtitle,
  image,
  badge,
  highlights,
  href,
  dark = false,
  floatVariant = "none",
  className = "",
  priority = false,
}: FloatingCard3DProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, mx: 50, my: 50 });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const px = (x / rect.width) * 100;
    const py = (y / rect.height) * 100;
    const ry = ((x - rect.width / 2) / rect.width) * 10;
    const rx = -((y - rect.height / 2) / rect.height) * 10;
    setTilt({ rx, ry, mx: px, my: py });
  };

  const handlePointerLeave = () => {
    setTilt({ rx: 0, ry: 0, mx: 50, my: 50 });
  };

  const floatClass =
    floatVariant === "slow"
      ? "animate-float-slow"
      : floatVariant === "delayed"
      ? "animate-float-delayed"
      : floatVariant === "third"
      ? "animate-float-third"
      : "";

  const content = (
    <div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{
        transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
      }}
      className={`card-3d group relative flex h-full flex-col overflow-hidden rounded-3xl border transition-shadow duration-300 ${
        dark
          ? "border-white/12 bg-[#141c2f]/90 text-slate-100 shadow-2xl shadow-black/40 hover:border-[#e2a890]/50"
          : "border-slate-200/80 bg-white text-slate-900 shadow-lg shadow-slate-900/5 hover:border-teal-500/40 hover:shadow-xl hover:shadow-teal-900/10 dark:border-white/12 dark:bg-[#101726] dark:text-slate-100 dark:shadow-black/40 dark:hover:border-teal-400/40"
      } ${floatClass} ${className}`}
    >
      {/* Dynamic pointer spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: `radial-gradient(320px circle at ${tilt.mx}% ${tilt.my}%, ${
            dark ? "rgba(226, 168, 144, 0.14)" : "rgba(20, 184, 166, 0.12)"
          }, transparent 70%)`,
        }}
      />

      {/* Image Header */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-900">
        <img
          src={image}
          alt={title}
          width={800}
          height={500}
          decoding="async"
          loading="eager"
          fetchPriority={priority ? "high" : undefined}
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div
          aria-hidden="true"
          className={`absolute inset-0 bg-gradient-to-t ${
            dark
              ? "from-[#141c2f] via-[#141c2f]/20 to-transparent"
              : "from-slate-950/45 via-transparent to-transparent"
          }`}
        />
        {badge && (
          <span
            className={`absolute left-4 top-4 rounded-full px-3 py-1 text-xs font-semibold tracking-wide backdrop-blur-md ${
              dark
                ? "border border-white/20 bg-black/45 text-[#f6d5c7]"
                : "border border-white/40 bg-white/85 text-slate-900"
            }`}
          >
            {badge}
          </span>
        )}
      </div>

      {/* Card Body */}
      <div className="relative z-20 flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between gap-3">
          <h3
            className={`font-display text-xl sm:text-2xl font-medium leading-snug ${
              dark ? "text-white" : "text-slate-900 dark:text-white"
            }`}
          >
            {title}
          </h3>
          {href && (
            <span
              aria-hidden="true"
              className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                dark
                  ? "border-white/15 bg-white/5 text-[#e2a890]"
                  : "border-slate-200 bg-slate-50 text-teal-700 dark:border-white/15 dark:bg-white/5 dark:text-teal-300"
              }`}
            >
              <ArrowUpRight className="h-4 w-4" />
            </span>
          )}
        </div>

        <p
          className={`mt-2 text-sm leading-relaxed ${
            dark ? "text-slate-300" : "text-slate-600 dark:text-slate-300"
          }`}
        >
          {subtitle}
        </p>

        {highlights && highlights.length > 0 && (
          <div className="mt-auto flex flex-wrap gap-1.5 pt-5">
            {highlights.map((item) => (
              <span
                key={item}
                className={`rounded-full px-2.5 py-1 text-[11px] font-medium ${
                  dark
                    ? "bg-white/8 text-slate-200 border border-white/10"
                    : "bg-slate-100 text-slate-700 border border-slate-200/70 dark:bg-white/8 dark:text-slate-200 dark:border-white/10"
                }`}
              >
                {item}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );

  if (href) {
    return (
      <Link href={href} className="perspective-stage block h-full">
        {content}
      </Link>
    );
  }

  return <div className="perspective-stage h-full">{content}</div>;
}
