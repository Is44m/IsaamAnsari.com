"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import SectionHead from "./SectionHead";
import { about, stats } from "@/lib/site";

const words = about.split(" ");

function Word({ word, progress, range }: Readonly<{ word: string; progress: MotionValue<number>; range: [number, number] }>) {
  const opacity = useTransform(progress, range, [0.16, 1]);
  return (
    <motion.span style={{ opacity }} className="inline-block whitespace-pre">
      {word}{" "}
    </motion.span>
  );
}

export default function About() {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.45"] });

  return (
    <section id="about" aria-labelledby="about-title" className="gutter scroll-mt-16 py-[clamp(5rem,12vw,10rem)]">
      <h2 id="about-title" className="sr-only">About Isaam Ansari</h2>
      <SectionHead id="about" />
      <div className="mt-[clamp(2.5rem,6vw,5rem)] grid grid-cols-12 gap-x-6">
        <div className="col-span-12 md:col-span-9 md:col-start-4">
          <p ref={ref} className="semi-wide text-[clamp(1.6rem,3.6vw,3.25rem)] font-medium leading-[1.12] tracking-[-0.035em]">
            {words.map((w, i) => (
              <Word key={`${w}-${i}`} word={w} progress={scrollYProgress} range={[i / words.length, Math.min(1, (i + 1.5) / words.length)]} />
            ))}
          </p>

          <dl className="mt-[clamp(3.5rem,7vw,6rem)] grid grid-cols-1 border-t border-line sm:grid-cols-3">
            {stats.map((s, i) => (
              <div
                key={s.label}
                data-reveal
                style={{ "--d": `${i * 0.1}s` } as React.CSSProperties}
                className="flex items-baseline justify-between gap-4 border-b border-line py-5 sm:flex-col sm:items-start sm:justify-start sm:border-b-0 sm:border-r sm:py-6 sm:pr-6 sm:last:border-r-0 sm:[&:not(:first-child)]:pl-6"
              >
                <dt className="mono order-2 text-ink-3 sm:mt-3">{s.label}</dt>
                <dd className="wide order-1 text-[clamp(2.75rem,5.5vw,4.5rem)] font-bold leading-none tracking-[-0.05em]">{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
