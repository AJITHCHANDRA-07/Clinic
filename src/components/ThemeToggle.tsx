"use client";

import { useEffect, useState } from "react";
import { Sun, Moon } from "lucide-react";

type Scheme = "light" | "dark";

const STORAGE_KEY = "color-scheme";

function getSystemScheme(): Scheme {
  if (typeof window === "undefined") return "light";
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function getStoredScheme(): Scheme | null {
  try {
    const val = localStorage.getItem(STORAGE_KEY);
    return val === "light" || val === "dark" ? val : null;
  } catch {
    return null;
  }
}

function applyMetaScheme(value: Scheme | null) {
  const meta = document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]');
  if (meta) {
    meta.content = value ?? "light dark";
  }
}

export function ThemeToggle() {
  const [rendered, setRendered] = useState<Scheme>("light");

  useEffect(() => {
    const sync = () => {
      const stored = getStoredScheme();
      applyMetaScheme(stored);
      setRendered(stored ?? getSystemScheme());
    };

    sync();

    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const onSystemChange = () => {
      if (!getStoredScheme()) {
        setRendered(getSystemScheme());
      }
    };
    const onStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY || e.key === null) {
        sync();
      }
    };

    mq.addEventListener("change", onSystemChange);
    window.addEventListener("storage", onStorage);
    return () => {
      mq.removeEventListener("change", onSystemChange);
      window.removeEventListener("storage", onStorage);
    };
  }, []);

  const handleToggle = () => {
    const current = getStoredScheme() ?? getSystemScheme();
    const target: Scheme = current === "dark" ? "light" : "dark";
    const system = getSystemScheme();

    try {
      if (target !== system) {
        localStorage.setItem(STORAGE_KEY, target);
      } else {
        localStorage.removeItem(STORAGE_KEY);
      }
    } catch {
      // Ignore storage errors when site data is restricted
    }

    applyMetaScheme(target !== system ? target : null);
    setRendered(target);
  };

  const label = rendered === "dark" ? "Switch to light mode" : "Switch to dark mode";

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-label={label}
      title={label}
      className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/5 text-slate-200 transition hover:bg-white/12 hover:text-white cursor-pointer"
    >
      <Sun
        className="hidden dark:block h-[18px] w-[18px] text-[#f6d5c7]"
        strokeWidth={1.75}
        aria-hidden="true"
      />
      <Moon
        className="block dark:hidden h-[18px] w-[18px] text-slate-200"
        strokeWidth={1.75}
        aria-hidden="true"
      />
    </button>
  );
}
