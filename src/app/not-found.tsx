import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="flex min-h-[65vh] items-center justify-center bg-[#faf8f5] dark:bg-[#070b14] px-5 py-20 text-center">
      <div className="max-w-md space-y-5">
        <p className="text-xs font-semibold uppercase tracking-widest text-teal-700 dark:text-teal-400">
          404 · Page Not Found
        </p>
        <h1 className="font-display text-4xl text-slate-900 dark:text-white">
          This page could not be found
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-300">
          Return to Dr. Vivek’s Skin & Hair Clinic home page or book your consultation directly.
        </p>
        <div className="pt-2">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full bg-slate-900 dark:bg-gradient-to-r dark:from-[#e2a890] dark:to-[#f6d5c7] px-6 py-3 text-sm font-semibold text-white dark:text-slate-950 transition hover:bg-slate-800"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
