"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import SectionHead from "./SectionHead";
import { appearances, type Appearance, type Role } from "@/lib/site";

const band: Record<Role, { bg: string; fg: string }> = {
  Speaker: { bg: "var(--signal)", fg: "#0f0f0d" },
  Workshop: { bg: "#0f0f0d", fg: "#eeece6" },
  Judge: { bg: "#2f4bff", fg: "#ffffff" },
  Moderator: { bg: "#1d6b47", fg: "#ffffff" },
  Delegate: { bg: "#d9d2c3", fg: "#0f0f0d" },
};

function Badge({ a }: Readonly<{ a: Appearance }>) {
  const b = band[a.role];
  return (
    <article className="badge relative flex h-full flex-col overflow-hidden rounded-[14px] border border-line bg-card">
      {/* Photo slot: set `image` in src/lib/site.ts. Until then the year holds the space. */}
      <div className="relative m-3 mb-0 aspect-[16/10] overflow-hidden rounded-[8px] bg-paper-2">
        {a.image ? (
          <Image src={a.image} alt={`${a.name}, ${a.year}`} fill sizes="300px" className="object-cover" />
        ) : (
          <span
            aria-hidden
            className="wide absolute inset-0 grid place-items-center text-[3.25rem] font-extrabold tracking-[-0.05em] text-transparent [-webkit-text-stroke:1px_var(--line)]"
          >
            {a.year}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col px-5 pb-6 pt-5">
        <h3 className="semi-wide text-[1.5rem] font-bold leading-[1.04] tracking-[-0.04em]">{a.name}</h3>
        <p className="mt-2.5 text-[0.9375rem] leading-snug text-ink-2">{a.detail}</p>
        <p className="mono mt-auto pt-5 text-ink-3">{a.location}</p>
      </div>

      <div
        className="wide flex items-center justify-between px-5 py-3 text-[1.3rem] font-extrabold uppercase tracking-[-0.03em]"
        style={{ background: b.bg, color: b.fg }}
      >
        <span>{a.role}</span>
        <span className="font-mono text-xs font-medium tracking-normal opacity-70">{a.year}</span>
      </div>
    </article>
  );
}

function Arrow({ dir, onClick }: Readonly<{ dir: "prev" | "next"; onClick: () => void }>) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={dir === "prev" ? "Previous appearance" : "Next appearance"}
      className="grid h-11 w-11 place-items-center rounded-full border border-line text-lg transition-colors hover:border-ink hover:bg-ink hover:text-paper"
    >
      {dir === "prev" ? "←" : "→"}
    </button>
  );
}

export default function Stage() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "start", dragFree: true }, [
    Autoplay({ delay: 2800, stopOnInteraction: false, stopOnMouseEnter: true }),
  ]);
  const [selected, setSelected] = useState(0);

  useEffect(() => {
    if (!emblaApi) return;
    const on = () => setSelected(emblaApi.selectedScrollSnap());
    emblaApi.on("select", on);
    on();
    return () => {
      emblaApi.off("select", on);
    };
  }, [emblaApi]);

  const prev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const next = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  return (
    <section id="stage" aria-labelledby="stage-title" className="scroll-mt-16 bg-paper-2 py-[clamp(5rem,10vw,9rem)]">
      <div className="gutter">
        <SectionHead id="stage" />
        <div className="mt-[clamp(2.5rem,6vw,5rem)] grid grid-cols-12 gap-x-6">
          <div className="col-span-12 flex flex-wrap items-end justify-between gap-6 md:col-span-9 md:col-start-4">
            <h2 id="stage-title" className="h2 max-w-[13ch]" data-reveal>
              Talks, workshops, a few judging panels.
            </h2>
            <div className="flex items-center gap-4">
              <span className="mono tabular-nums text-ink-3" aria-live="polite">
                {String(selected + 1).padStart(2, "0")} / {String(appearances.length).padStart(2, "0")}
              </span>
              <Arrow dir="prev" onClick={prev} />
              <Arrow dir="next" onClick={next} />
            </div>
          </div>
        </div>
      </div>

      {/* Vertical padding inside the clipped viewport gives hover shadows room; negative margin keeps the rhythm */}
      <div className="embla-mask -my-10 mt-[clamp(1rem,3vw,2.5rem)] overflow-hidden" ref={emblaRef}>
        <ul className="flex touch-pan-y gap-4 px-[var(--gutter)] py-14" aria-label="Speaking appearances">
          {appearances.map((a) => (
            <li key={a.name} className="min-w-0 flex-[0_0_min(80vw,300px)]">
              <Badge a={a} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
