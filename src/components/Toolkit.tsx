import SectionHead from "./SectionHead";
import { toolkit } from "@/lib/site";

export default function Toolkit() {
  return (
    <section id="toolkit" aria-labelledby="toolkit-title" className="gutter scroll-mt-16 py-[clamp(5rem,10vw,9rem)]">
      <SectionHead id="toolkit" />
      <div className="mt-[clamp(2.5rem,6vw,5rem)] grid grid-cols-12 gap-x-6">
        <div className="col-span-12 md:col-span-9 md:col-start-4">
          <h2 id="toolkit-title" className="h2" data-reveal>The toolkit.</h2>
        </div>
      </div>
          <div className="mt-[clamp(3rem,6vw,5rem)] grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 xl:grid-cols-4">
            {toolkit.map((g, gi) => {
              const vibe = gi === toolkit.length - 1;
              return (
                <div
                  key={g.name}
                  data-reveal
                  style={{ "--d": `${gi * 0.08}s` } as React.CSSProperties}
                  className={vibe ? "rounded-xl bg-ink p-5 text-paper sm:-mt-5" : ""}
                >
                  <h3 className={`semi-wide border-t pt-4 text-lg font-semibold tracking-[-0.02em] ${vibe ? "border-paper/30" : "border-ink"}`}>
                    {g.name}
                    {vibe && <span aria-hidden className="ml-2 text-signal">✳</span>}
                  </h3>
                  {g.note && <p className="mono mt-1 opacity-60">{g.note}</p>}
                  <ul className="mt-4">
                    {g.items.map((item) => (
                      <li
                        key={item}
                        className={`group border-b py-2.5 text-[1rem] tracking-[-0.01em] ${vibe ? "border-paper/15" : "border-line"}`}
                      >
                        <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
    </section>
  );
}
