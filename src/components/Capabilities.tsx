"use client";

import { useState } from "react";
import SectionHead from "./SectionHead";
import { capabilities } from "@/lib/site";

const pad = (n: number) => String(n).padStart(2, "0");

export default function Capabilities() {
  const [i, setI] = useState(0);
  const c = capabilities[i];

  return (
    <section id="capabilities" aria-labelledby="cap-title" className="gutter scroll-mt-16 pb-[clamp(5rem,10vw,9rem)]">
      <SectionHead id="capabilities" />
      <div className="mt-[clamp(2.5rem,6vw,5rem)] grid grid-cols-12 gap-x-6 gap-y-10">
        <div className="col-span-12 md:col-span-3">
          <h2 id="cap-title" className="sr-only">What I can do</h2>
          <div role="tablist" aria-label="Capabilities" className="flex gap-2 md:flex-col md:gap-0">
            {capabilities.map((cap, k) => (
              <button
                key={cap.key}
                role="tab"
                type="button"
                aria-selected={k === i}
                aria-controls="cap-panel"
                onClick={() => setI(k)}
                className={`group flex items-baseline gap-3 rounded-full border px-4 py-2 text-left transition-colors md:rounded-none md:border-0 md:border-t md:px-0 md:py-4 ${
                  k === i ? "border-ink text-ink" : "border-line text-ink-3 hover:text-ink"
                }`}
              >
                <span className="mono hidden md:inline">{pad(k + 1)}</span>
                <span className="semi-wide text-[1.05rem] font-semibold tracking-[-0.02em] md:text-[1.35rem]">{cap.key}</span>
              </button>
            ))}
          </div>
        </div>

        <div id="cap-panel" role="tabpanel" className="col-span-12 md:col-span-9" aria-live="polite">
          <div key={c.key} className="cap-in">
            <p className="mono text-ink-3">
              {pad(i + 1)} / {pad(capabilities.length)}
            </p>
            <p className="h2 mt-4 max-w-[16ch]">{c.headline}</p>
            <ul className="mt-10 grid gap-x-6 border-t border-line sm:grid-cols-3">
              {c.points.map((pt) => (
                <li key={pt} className="border-b border-line py-4 text-[1.0625rem] leading-snug sm:border-b-0 sm:pr-4">
                  {pt}
                </li>
              ))}
            </ul>
            <p className="mt-8 max-w-[60ch] text-[1.0625rem] leading-relaxed text-ink-2">
              <span className="mono mr-3 text-ink-3">Proof</span>
              {c.proof}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
