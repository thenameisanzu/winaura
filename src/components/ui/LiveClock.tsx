"use client";

import { useEffect, useState } from "react";

/** Small "Kottayam · 09:20 IST" readout – a tech-company touch. Renders after mount (no hydration mismatch). */
export function LiveClock() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const fmt = () =>
      new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", hour12: false, timeZone: "Asia/Kolkata" }).format(new Date());
    setTime(fmt());
    const id = setInterval(() => setTime(fmt()), 20000);
    return () => clearInterval(id);
  }, []);
  return <span className="tabular-nums">{time || "--:--"} IST</span>;
}
