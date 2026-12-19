"use client";

import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { Globe, Moon, Sun } from "./Icons";
import { site } from "@/lib/site";

type Theme = "light" | "dark";

const hourIn = (d: Date) =>
  Number(new Intl.DateTimeFormat("en-GB", { hour: "numeric", hourCycle: "h23", timeZone: site.timeZone }).format(d));
const minuteIn = (d: Date) =>
  new Intl.DateTimeFormat("en-GB", { minute: "2-digit", timeZone: site.timeZone }).format(d).padStart(2, "0");
export const naturalTheme = (d = new Date()): Theme => {
  const h = hourIn(d);
  return h >= 6 && h < 18 ? "light" : "dark";
};

/**
 * The site's theme is the actual time of day in Abu Dhabi.
 * Clicking the clock skips 12 hours: the hours spin forward while night (or day)
 * floods out from the clock in a circle.
 */
export default function ThemeClock({ compact = false }: Readonly<{ compact?: boolean }>) {
  const btn = useRef<HTMLButtonElement>(null);
  const [now, setNow] = useState<Date | null>(null);
  const [theme, setTheme] = useState<Theme>("light");
  const [spin, setSpin] = useState(0); // extra hours shown while spinning
  const [hint, setHint] = useState(false);

  useEffect(() => {
    setTheme((document.documentElement.dataset.theme as Theme) || "light");
    setNow(new Date());
    const t = setInterval(() => setNow(new Date()), 15_000);
    const sync = () => setTheme((document.documentElement.dataset.theme as Theme) || "light");
    window.addEventListener("themechange", sync);
    try {
      if (!sessionStorage.getItem("clock-hint")) {
        setHint(true);
        sessionStorage.setItem("clock-hint", "1");
      }
    } catch {}
    return () => {
      clearInterval(t);
      window.removeEventListener("themechange", sync);
    };
  }, []);

  const skipped = now ? theme !== naturalTheme(now) : false;
  const hour = now ? (hourIn(now) + (skipped ? 12 : 0) + spin) % 24 : null;
  const label = now ? `${String(hour).padStart(2, "0")}:${minuteIn(now)}` : "--:--";

  const toggle = () => {
    const next: Theme = theme === "light" ? "dark" : "light";
    setHint(false);
    const apply = () => {
      const root = document.documentElement;
      root.dataset.theme = next;
      try {
        if (now && next === naturalTheme(now)) sessionStorage.removeItem("theme");
        else sessionStorage.setItem("theme", next);
      } catch {}
      setTheme(next);
      setSpin(0);
      window.dispatchEvent(new Event("themechange"));
    };

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const doc = document as Document & { startViewTransition?: (cb: () => void) => { ready: Promise<void> } };
    if (reduce || !doc.startViewTransition || !btn.current) {
      apply();
      return;
    }

    // Spin the hour hand forward 12 hours, then flip the world.
    let h = 0;
    const iv = setInterval(() => {
      h += 1;
      setSpin(h);
      if (h >= 12) {
        clearInterval(iv);
        const r = btn.current!.getBoundingClientRect();
        const x = r.left + r.width / 2;
        const y = r.top + r.height / 2;
        const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
        const vt = doc.startViewTransition!(() => flushSync(apply));
        vt.ready.then(() => {
          document.documentElement.animate(
            { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
            { duration: 1100, easing: "cubic-bezier(0.7, 0, 0.2, 1)", pseudoElement: "::view-transition-new(root)" }
          );
        });
      }
    }, 38);
  };

  const isDark = theme === "dark";
  const verb = isDark ? "Skip to morning" : "Skip to night";

  return (
    <span className="relative inline-flex">
      <button
        ref={btn}
        type="button"
        onClick={toggle}
        title={`${verb} in ${site.city}`}
        aria-label={`It's ${label} in ${site.city}. ${verb}: switch to ${isDark ? "light" : "dark"} mode`}
        className="mono group inline-flex items-center gap-2 rounded-full py-1"
      >
        <Globe />
        {!compact && <span>{site.city}</span>}
        <span className="tabular-nums" suppressHydrationWarning>{label}</span>
        <span className="inline-block transition-transform duration-500 group-hover:rotate-[30deg]">
          {isDark ? <Moon /> : <Sun />}
        </span>
      </button>
      {hint && (
        <span className="clock-hint mono pointer-events-none absolute right-0 top-full mt-2 whitespace-nowrap normal-case opacity-0">
          ↑ tap the clock: {isDark ? "skip to morning" : "skip to night"}
        </span>
      )}
    </span>
  );
}
