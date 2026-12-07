"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

/**
 * Light / Dark theme toggle.
 * Persists choice in localStorage and toggles the `.light` class on <html>.
 */
export function ThemeToggle() {
  const [light, setLight] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setLight(document.documentElement.classList.contains("light"));
  }, []);

  function toggle() {
    const next = !light;
    setLight(next);
    document.documentElement.classList.toggle("light", next);
    try {
      localStorage.setItem("theme", next ? "light" : "dark");
    } catch {
      /* ignore storage errors */
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={light ? "Switch to dark mode" : "Switch to light mode"}
      title={light ? "Dark mode" : "Light mode"}
      className="group grid h-9 w-9 shrink-0 place-items-center rounded-full border border-white/15 bg-white/[0.06] text-fg/80 transition-all duration-300 hover:scale-105 hover:bg-white/15 hover:text-fg active:scale-95 sm:h-10 sm:w-10"
    >
      {mounted ? (
        light ? <Moon className="h-4 w-4 transition-transform duration-300 group-hover:-rotate-12" strokeWidth={1.8} /> : <Sun className="h-4 w-4 transition-transform duration-300 group-hover:rotate-45" strokeWidth={1.8} />
      ) : (
        <Sun className="h-4 w-4 opacity-50" strokeWidth={1.8} />
      )}
    </button>
  );
}
