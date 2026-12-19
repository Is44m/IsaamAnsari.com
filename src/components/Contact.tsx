"use client";

import { useState } from "react";
import Mark from "./Mark";
import FitText from "./FitText";
import SectionHead from "./SectionHead";
import { Globe } from "./Icons";
import { useLocalTime } from "./Nav";
import { site } from "@/lib/site";

const links = [
  { label: "LinkedIn", href: site.linkedin, value: "in/isaam" },
  { label: "GitHub", href: site.github, value: "Is44m" },
  { label: "Calendar", href: site.cal, value: "cal.com/isaama" },
];

export default function Contact() {
  const time = useLocalTime();
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${site.email}`;
    }
  };

  return (
    <footer id="contact" className="ink rounded-t-[clamp(1.25rem,3vw,2.5rem)]">
      <section aria-labelledby="contact-title" className="gutter pt-[clamp(5rem,10vw,9rem)]">
        <SectionHead id="contact" inverted />
        <div className="mt-[clamp(2.5rem,6vw,5rem)] grid grid-cols-12 gap-x-6">
          <div className="col-span-12 md:col-span-9 md:col-start-4">
            <h2 id="contact-title" className="h2" data-reveal>Say hello.</h2>
            <p className="mt-6 max-w-[46ch] text-[clamp(1rem,1.3vw,1.125rem)] leading-relaxed text-on-ink-2" data-reveal>
              Hiring, investing, building something, or just catching up. Whatever it&apos;s about, I read everything.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3" data-reveal>
              <a
                href={site.cal}
                target="_blank"
                rel="noopener"
                className="group inline-flex items-center gap-3 rounded-full bg-signal px-6 py-3.5 font-semibold text-[#0f0f0d] transition-transform duration-300 hover:-translate-y-0.5"
              >
                Book 30 minutes
                <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
              </a>
              <button
                type="button"
                onClick={copy}
                className="inline-flex items-center gap-3 rounded-full border border-line-ink px-6 py-3.5 font-semibold transition-colors hover:border-on-ink"
              >
                <span aria-live="polite">{copied ? "Copied" : "Copy email"}</span>
              </button>
            </div>
          </div>
        </div>

        <a
          href={`mailto:${site.email}`}
          className="group mt-[clamp(4rem,9vw,8rem)] block border-y border-line-ink py-[clamp(1rem,2vw,1.75rem)]"
          aria-label={`Email ${site.email}`}
        >
          <FitText fallback={9.4} className="wide font-extrabold leading-[0.9] tracking-[-0.05em] transition-colors duration-500 group-hover:text-signal">
            {site.email}
          </FitText>
        </a>

        <div className="grid grid-cols-1 gap-y-2 py-10 sm:grid-cols-3 sm:gap-x-6">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              target="_blank"
              rel="me noopener"
              className="group flex items-baseline justify-between border-b border-line-ink py-3 sm:flex-col sm:items-start sm:gap-2 sm:border-b-0"
            >
              <span className="mono text-on-ink-3">{l.label}</span>
              <span className="flex items-center gap-2 font-medium">
                <span className="u-link">{l.value}</span>
                <span className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">↗</span>
              </span>
            </a>
          ))}
        </div>
      </section>

      <div className="gutter mono flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t border-line-ink py-6 text-on-ink-3">
        <span className="flex items-center gap-3">
          <Mark size={20} tile={false} title="" />© {new Date().getFullYear()} {site.name}
        </span>
        <span className="flex items-center gap-2">
          <Globe />
          {site.city} <span className="tabular-nums text-on-ink" suppressHydrationWarning>{time ?? "--:--"}</span>
        </span>
        <a href="#top" className="u-link text-on-ink">Back to top ↑</a>
      </div>
    </footer>
  );
}
