"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";

/**
 * Sizes its text so the line spans the parent's full width exactly.
 * `fallback` is the SSR estimate (in vw) so the first paint is already close.
 */
export default function FitText({
  children,
  fallback,
  className,
  as: Tag = "span",
}: Readonly<{ children: ReactNode; fallback: number; className?: string; as?: "span" | "div" }>) {
  const wrap = useRef<HTMLElement>(null);
  const inner = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const w = wrap.current;
    const t = inner.current;
    if (!w || !t) return;
    const fit = () => {
      t.style.fontSize = "100px";
      const ratio = w.clientWidth / t.scrollWidth;
      t.style.fontSize = `${Math.floor(100 * ratio * 100) / 100}px`;
    };
    fit();
    document.fonts?.ready.then(fit);
    const ro = new ResizeObserver(fit);
    ro.observe(w);
    return () => ro.disconnect();
  }, []);

  return (
    <Tag ref={wrap as never} className={className} style={{ display: "block", width: "100%" }}>
      <span
        ref={inner}
        style={{ fontSize: `${fallback}vw`, display: "inline-block", whiteSpace: "nowrap" }}
      >
        {children}
      </span>
    </Tag>
  );
}
