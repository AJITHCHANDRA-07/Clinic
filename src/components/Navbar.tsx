"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { Phone, Menu, X, Sparkles, Calendar } from "lucide-react";
import { CLINIC_INFO } from "@/data/clinicData";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/lasers", label: "Lasers & 3D Tech" },
  { href: "/about", label: "Dr. Vivek & Clinic" },
  { href: "/book", label: "Book Visit" },
  { href: "/terms", label: "Terms" },
];

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <>
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-[#0b101d]/90 backdrop-blur-xl border-b border-white/10 shadow-lg shadow-black/20"
            : "bg-[#0b101d]/80 backdrop-blur-md border-b border-white/5"
        } text-slate-50`}
      >
        <div className="mx-auto flex h-[74px] max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
          <Link
            href="/"
            className="group flex items-center gap-3 text-left focus-visible:outline-2"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-teal-400/20 to-[#e2a890]/20 border border-white/15 text-[#e2a890] transition-transform duration-300 group-hover:scale-105">
              <Sparkles className="h-5 w-5" aria-hidden="true" />
            </span>
            <span className="leading-tight">
              <span className="block text-xs font-bold tracking-wide text-[#f6d5c7]">
                {CLINIC_INFO.doctor.name}
              </span>
              <span className="font-display block text-sm sm:text-base font-medium text-white">
                Skin &amp; Hair Clinic
              </span>
              <span className="block text-[10px] font-medium tracking-wider uppercase text-teal-300/85">
                Sagar X Road, LB Nagar · Hyderabad
              </span>
            </span>
          </Link>

          <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={`rounded-full px-4 py-2 text-sm font-medium transition-colors duration-200 ${
                    active
                      ? "bg-white/12 text-[#f6d5c7]"
                      : "text-slate-300 hover:bg-white/8 hover:text-white"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href={CLINIC_INFO.contact.phoneHref}
              className="hidden sm:inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-medium text-slate-200 transition hover:bg-white/10 hover:text-white"
            >
              <Phone className="h-3.5 w-3.5 text-teal-400" aria-hidden="true" />
              <span>{CLINIC_INFO.contact.phoneDisplay}</span>
            </a>
            <Link
              href="/book"
              className="hidden sm:inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#e2a890] to-[#f6d5c7] px-5 py-2.5 text-sm font-semibold text-slate-950 shadow-md shadow-[#e2a890]/20 transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-[#e2a890]/30"
            >
              <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Book Slot</span>
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-white lg:hidden cursor-pointer"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <nav
            aria-label="Mobile navigation"
            className="border-t border-white/10 bg-[#0b101d]/95 px-5 py-4 lg:hidden"
          >
            <div className="flex flex-col gap-1.5">
              {NAV_LINKS.map((link) => {
                const active = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    className={`rounded-xl px-4 py-3 text-base font-medium transition ${
                      active
                        ? "bg-white/10 text-[#f6d5c7]"
                        : "text-slate-300 hover:bg-white/5 hover:text-white"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </div>
          </nav>
        )}
      </header>

      {/* Mobile bottom action bar */}
      <div className="fixed inset-x-0 bottom-0 z-50 flex gap-2 border-t border-white/10 bg-[#0b101d]/95 px-4 py-2.5 backdrop-blur-lg sm:hidden">
        <a
          href={CLINIC_INFO.contact.phoneHref}
          className="flex flex-1 items-center justify-center gap-2 rounded-full border border-white/20 py-2.5 text-sm font-semibold text-white"
        >
          <Phone className="h-4 w-4 text-teal-400" aria-hidden="true" />
          Call Clinic
        </a>
        <Link
          href="/book"
          className="flex flex-1 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#e2a890] to-[#f6d5c7] py-2.5 text-sm font-semibold text-slate-950"
        >
          <Calendar className="h-4 w-4" aria-hidden="true" />
          Book Slot
        </Link>
      </div>
    </>
  );
}
