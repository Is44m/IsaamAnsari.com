"use client";

import { useEffect, useRef } from "react";

/**
 * A live voice signal. Idles at a low hum; pointer movement "speaks" into it,
 * raising energy that decays back to idle. Pauses when off-screen or hidden.
 */
export default function Waveform({ className }: Readonly<{ className?: string }>) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let ink = "#0f0f0d";
    let signal = "#ff4a1c";
    const readColors = () => {
      const styles = getComputedStyle(document.documentElement);
      ink = styles.getPropertyValue("--ink").trim() || ink;
      signal = styles.getPropertyValue("--signal").trim() || signal;
    };
    readColors();
    const onTheme = () => {
      readColors();
      if (reduce) frame();
    };
    window.addEventListener("themechange", onTheme);

    let w = 0;
    let h = 0;
    let dpr = 1;
    let raf = 0;
    let visible = true;
    let energy = 0.25;
    let target = 0.25;
    let pointerX = -1;
    let lastX = 0;
    let lastY = 0;
    let t = 0;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      const r = canvas.getBoundingClientRect();
      w = r.width;
      h = r.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      const speed = Math.min(Math.hypot(dx, dy) / 40, 1);
      target = Math.min(1, Math.max(target, 0.25 + speed * 0.9));
      pointerX = (e.clientX - r.left) / r.width;
    };

    const draw = (amp: number, phase: number, freq: number, color: string, width: number, alpha: number) => {
      const mid = h / 2;
      ctx.beginPath();
      ctx.lineWidth = width;
      ctx.strokeStyle = color;
      ctx.globalAlpha = alpha;
      const step = 3;
      for (let x = 0; x <= w; x += step) {
        const u = x / w;
        // Taper to zero at both edges, like a real voice envelope
        const env = Math.pow(Math.sin(Math.PI * u), 1.6);
        const focus = pointerX >= 0 ? Math.exp(-Math.pow((u - pointerX) / 0.16, 2)) : 0;
        const a = amp * (0.6 + focus * 0.8) * env;
        const y =
          mid +
          a *
            (Math.sin(u * freq * 6.0 + phase) * 0.55 +
              Math.sin(u * freq * 13.7 - phase * 1.7) * 0.3 +
              Math.sin(u * freq * 29.3 + phase * 2.3) * 0.15);
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    };

    const frame = () => {
      raf = 0;
      if (!visible) return;
      t += 0.016;
      target += (0.22 - target) * 0.02;
      energy += (target - energy) * 0.08;
      ctx.clearRect(0, 0, w, h);
      const A = (h / 2) * 0.62 * energy;
      draw(A * 0.55, t * 1.3 + 2, 1.15, ink, 1, 0.18);
      draw(A * 0.8, -t * 1.1 + 4, 0.9, ink, 1, 0.35);
      draw(A, t * 1.8, 1, ink, 1.6, 1);
      draw(A * 0.7, t * 2.4 + 1.2, 1.3, signal, 1.4, 0.95);
      ctx.globalAlpha = 1;
      if (!reduce) raf = requestAnimationFrame(frame);
    };

    const start = () => {
      if (!raf && visible) raf = requestAnimationFrame(frame);
    };

    resize();
    frame();

    const ro = new ResizeObserver(() => {
      resize();
      if (reduce) frame();
    });
    ro.observe(canvas);

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting && !document.hidden;
      start();
    });
    io.observe(canvas);

    const onVis = () => {
      visible = !document.hidden;
      start();
    };
    document.addEventListener("visibilitychange", onVis);
    if (!reduce) window.addEventListener("pointermove", onMove, { passive: true });

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("themechange", onTheme);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden className={className} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", display: "block" }} />;
}
