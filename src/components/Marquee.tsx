import { marquee } from "@/lib/site";

function Row({ hidden = false }: Readonly<{ hidden?: boolean }>) {
  return (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {marquee.map((m) => (
        <li key={m.name} className="flex items-center">
          {m.href && !hidden ? (
            <a href={m.href} target="_blank" rel="noopener" className="semi-wide px-6 text-[clamp(1.1rem,1.8vw,1.5rem)] font-semibold tracking-[-0.03em] transition-colors hover:text-signal">
              {m.name}
            </a>
          ) : (
            <span className="semi-wide px-6 text-[clamp(1.1rem,1.8vw,1.5rem)] font-semibold tracking-[-0.03em] text-ink-2">{m.name}</span>
          )}
          <span aria-hidden className="text-signal">✳</span>
        </li>
      ))}
    </ul>
  );
}

/** Companies, partners and stages, scrolling under the hero. */
export default function Marquee() {
  return (
    <section aria-label="Companies and stages" className="marquee overflow-hidden border-y border-line py-5">
      <div className="marquee-track flex w-max">
        <Row />
        <Row hidden />
      </div>
    </section>
  );
}
