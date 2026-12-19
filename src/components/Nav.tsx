"use client";

import { useEffect, useState } from "react";
import Mark from "./Mark";
import ThemeClock from "./ThemeClock";
import { sections, site } from "@/lib/site";

export function useLocalTime() {
  const [time, setTime] = useState<string | null>(null);
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: site.timeZone });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const t = setInterval(tick, 15_000);
    return () => clearInterval(t);
  }, []);
  return time;
}

function useActiveSection() {
  const [active, setActive] = useState<string | null>(null);
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);
  return active;
}

export default function Nav() {
  const [open, setOpen] = useState(false);
  const active = useActiveSection();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      {/* Difference blending keeps the bar legible over any section, light or dark */}
      <header className="fixed inset-x-0 top-0 z-50 text-white mix-blend-difference">
        <nav aria-label="Primary" className="gutter flex h-16 items-center justify-between gap-4">
          <a href="#top" className="flex items-center gap-2.5" aria-label={`${site.name}, back to top`}>
            <Mark size={22} tile={false} title="" />
            <span className="semi-wide hidden text-[0.95rem] font-semibold tracking-[-0.02em] sm:inline">Isaam Ansari</span>
          </a>

          <div className="flex items-center gap-5 lg:gap-8">
            <ul className="hidden items-center gap-6 xl:flex">
              {sections.filter((s) => s.id !== "faq").map((s) => (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    aria-current={active === s.id ? "location" : undefined}
                    className={`mono u-link transition-opacity ${active && active !== s.id ? "opacity-60 hover:opacity-100" : ""}`}
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
            <span className="hidden sm:inline-flex"><ThemeClock /></span>
            <span className="sm:hidden"><ThemeClock compact /></span>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-expanded={open}
              aria-controls="site-index"
              className="mono u-link xl:hidden"
            >
              Index
            </button>
          </div>
        </nav>
      </header>

      <div
        id="site-index"
        role="dialog"
        aria-modal="true"
        aria-label="Page index"
        className={`fixed inset-0 z-[60] flex flex-col bg-paper text-ink transition-[opacity,visibility] duration-500 ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <div className="gutter flex h-16 items-center justify-between">
          <span className="mono text-ink-3">Index</span>
          <button type="button" onClick={() => setOpen(false)} className="mono u-link">
            Close
          </button>
        </div>
        <ol className="gutter mt-auto pb-10">
          {sections.map((s, i) => (
            <li key={s.id} className="border-t border-line">
              <a
                href={`#${s.id}`}
                onClick={() => setOpen(false)}
                className="group flex items-baseline justify-between py-3"
                style={{ transitionDelay: `${i * 40}ms` }}
              >
                <span className="semi-wide text-[clamp(2.25rem,9vw,4.5rem)] font-bold leading-none tracking-[-0.045em] transition-transform duration-500 group-hover:translate-x-2">
                  {s.label}
                </span>
                <span className="mono text-ink-3">({String(i + 1).padStart(2, "0")})</span>
              </a>
            </li>
          ))}
        </ol>
      </div>
    </>
  );
}
