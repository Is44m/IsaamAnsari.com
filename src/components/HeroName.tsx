"use client";

import { useEffect, useRef } from "react";
import FitText from "./FitText";

const BASE = { wdth: 125, wght: 800 };
const NEAR = { wdth: 62, wght: 250 };

function Glyphs({ text, offset = 0 }: Readonly<{ text: string; offset?: number }>) {
  return (
    <>
      {[...text].map((ch, i) => (
        <span
          key={`${ch}-${i}`}
          className="name-glyph"
          style={{ "--i": i + offset, fontVariationSettings: `"wdth" ${BASE.wdth}, "wght" ${BASE.wght}` } as React.CSSProperties}
        >
          {ch === " " ? " " : ch}
        </span>
      ))}
    </>
  );
}

const cls = "font-extrabold uppercase leading-[0.8] tracking-[-0.045em]";

/**
 * The name is a variable font that responds to you: letters near the pointer
 * thin and narrow like a string being plucked, then ease back. Only ever narrows,
 * so the line can never overflow the width it was fitted to.
 */
export default function HeroName() {
  const root = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let glyphs: { el: HTMLElement; t: number; v: number }[] = [];
    const collect = () => {
      glyphs = [...el.querySelectorAll<HTMLElement>(".name-glyph")]
        .filter((g) => g.offsetParent !== null)
        .map((g) => ({ el: g, t: 0, v: 0 }));
    };
    collect();

    let px = -9999;
    let py = -9999;
    let raf = 0;
    const onMove = (e: PointerEvent) => {
      px = e.clientX;
      py = e.clientY;
      if (!raf) raf = requestAnimationFrame(tick);
    };

    const tick = () => {
      raf = 0;
      let moving = false;
      for (const g of glyphs) {
        const r = g.el.getBoundingClientRect();
        const dx = (px - (r.left + r.width / 2)) / Math.max(r.width * 2.2, 60);
        const dy = py < r.top - 160 || py > r.bottom + 160 ? 99 : 0;
        g.t = dy ? 0 : Math.exp(-dx * dx);
        g.v += (g.t - g.v) * 0.18;
        if (Math.abs(g.t - g.v) > 0.002) moving = true;
        const w = BASE.wdth + (NEAR.wdth - BASE.wdth) * g.v;
        const h = BASE.wght + (NEAR.wght - BASE.wght) * g.v;
        g.el.style.fontVariationSettings = `"wdth" ${w.toFixed(1)}, "wght" ${h.toFixed(0)}`;
      }
      if (moving) raf = requestAnimationFrame(tick);
    };

    const onLeave = () => {
      px = py = -9999;
      if (!raf) raf = requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    window.addEventListener("resize", collect);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("resize", collect);
    };
  }, []);

  return (
    <h1 ref={root} className="gutter pb-[clamp(0.75rem,2vh,1.5rem)]">
      <span className="sr-only">Isaam Ansari</span>
      <span aria-hidden className="hidden md:block">
        <FitText fallback={11.6} className={cls}>
          <span className="name-line"><Glyphs text="Isaam Ansari" /></span>
        </FitText>
      </span>
      <span aria-hidden className="md:hidden">
        <FitText fallback={24} className={cls}>
          <span className="name-line"><Glyphs text="Isaam" /></span>
        </FitText>
        <FitText fallback={20} className={cls}>
          <span className="name-line"><Glyphs text="Ansari" offset={5} /></span>
        </FitText>
      </span>
    </h1>
  );
}
