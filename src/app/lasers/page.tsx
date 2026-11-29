import Link from "next/link";
import { Calendar, Sparkles, ShieldCheck } from "lucide-react";
import { LASERS } from "@/data/clinicData";
import { FloatingCard3D } from "@/components/FloatingCard3D";
import { ThreeHeroScene } from "@/components/ThreeHeroScene";

export const metadata = {
  title: "Lasers & Technology | Dr. Vivek’s Skin & Hair Clinic",
  description:
    "Q-Switched Nd:YAG Laser, Fractional CO2 Laser, Diode Laser Hair Reduction, and Dermapen 4 Microneedling in LB Nagar, Hyderabad.",
};

export default function LasersPage() {
  return (
    <div className="bg-[#0b101d] text-slate-100">
      <section className="relative overflow-hidden py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-[#f6d5c7]">
              <Sparkles className="h-3.5 w-3.5 text-teal-400" aria-hidden="true" />
              <span>Precision Energy Devices</span>
            </div>
            <h1 className="font-display text-4xl sm:text-6xl font-normal text-white">
              Four clinical platforms, calibrated for your skin
            </h1>
            <p className="max-w-xl text-base sm:text-lg text-slate-300 leading-relaxed">
              From stubborn pigmentation and atrophic acne scars to comfortable diode hair reduction, every laser parameter is set by Dr. Kallem Vivek Reddy.
            </p>
            <div className="pt-2">
              <Link
                href="/book"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#e2a890] to-[#f6d5c7] px-7 py-3.5 text-sm font-semibold text-slate-950 transition hover:-translate-y-0.5"
              >
                <Calendar className="h-4 w-4" aria-hidden="true" />
                <span>Schedule Laser Assessment</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 heavy-3d-section">
            <ThreeHeroScene />
          </div>
        </div>
      </section>

      <section className="pb-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 space-y-10">
          <div className="grid gap-8 md:grid-cols-2">
            {LASERS.map((laser, idx) => (
              <div id={laser.id} key={laser.id}>
                <FloatingCard3D
                  title={laser.name}
                  subtitle={laser.description}
                  image={laser.image}
                  badge={laser.wavelengthOrTech}
                  highlights={laser.indications}
                  dark
                  floatVariant={idx % 2 === 0 ? "slow" : "delayed"}
                />
              </div>
            ))}
          </div>

          <div className="flex items-start gap-4 rounded-3xl border border-white/12 bg-[#141c2f] p-7 text-sm text-slate-300">
            <ShieldCheck className="h-6 w-6 shrink-0 text-teal-400" aria-hidden="true" />
            <div>
              <p className="font-semibold text-white">Clinical Safety Protocol</p>
              <p className="mt-1 leading-relaxed">
                Laser suitability, session count, and post-procedure sun protection depend on your Fitzpatrick skin type and medical history. Please review our{" "}
                <Link href="/terms#disclaimer" className="underline text-[#f6d5c7] hover:text-white">
                  Medical Disclaimer
                </Link>{" "}
                and consult in person before beginning any laser series.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
