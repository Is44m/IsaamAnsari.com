import SectionHead from "./SectionHead";
import { faqs } from "@/lib/site";

export default function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="gutter scroll-mt-16 pb-[clamp(5rem,10vw,9rem)]">
      <SectionHead id="faq" />
      <div className="mt-[clamp(2.5rem,6vw,5rem)] grid grid-cols-12 gap-x-6">
        <div className="col-span-12 md:col-span-9 md:col-start-4">
          <h2 id="faq-title" className="h2" data-reveal>The short version.</h2>
          <dl className="mt-[clamp(2.5rem,5vw,4rem)]">
            {faqs.map((f, i) => (
              <div
                key={f.q}
                data-reveal
                style={{ "--d": `${i * 0.06}s` } as React.CSSProperties}
                className="grid gap-2 border-t border-line py-6 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] sm:gap-8"
              >
                <dt className="semi-wide text-[1.15rem] font-semibold tracking-[-0.02em]">{f.q}</dt>
                <dd className="text-[1.0625rem] leading-relaxed text-ink-2">{f.a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
