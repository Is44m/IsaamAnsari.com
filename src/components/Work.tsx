import Image from "next/image";
import SectionHead from "./SectionHead";
import { jobs, type Job } from "@/lib/site";

function Logo({ job }: Readonly<{ job: Job }>) {
  if (job.id === "vector") {
    // Single-colour SVG as a mask, so it takes whatever colour the block needs.
    return (
      <span
        role="img"
        aria-label="VECTOR AI"
        className="block h-[22px] w-[105px] bg-on-ink"
        style={{
          WebkitMask: "url(/vector-logo.svg) no-repeat left center / contain",
          mask: "url(/vector-logo.svg) no-repeat left center / contain",
        }}
      />
    );
  }
  return (
    <span className="block rounded-md bg-[#f8f7f3] px-3 py-2">
      <Image src="/Trillet-logo.png" alt="Trillet AI" width={98} height={30} style={{ height: 24, width: "auto" }} />
    </span>
  );
}

export default function Work() {
  return (
    <section
      id="work"
      aria-labelledby="work-title"
      className="ink gutter rounded-t-[clamp(1.25rem,3vw,2.5rem)] py-[clamp(5rem,10vw,9rem)]"
    >
      <SectionHead id="work" inverted />
      <div className="mt-[clamp(2.5rem,6vw,5rem)] grid grid-cols-12 gap-x-6">
        <h2 id="work-title" className="h2 col-span-12 md:col-span-9 md:col-start-4" data-reveal>
          Companies I build with.
        </h2>
      </div>

      <ul className="mt-[clamp(3rem,6vw,5rem)] grid gap-4 md:grid-cols-2">
        {jobs.map((job, k) => (
          <li
            key={job.id}
            data-reveal
            style={{ "--d": `${k * 0.1}s` } as React.CSSProperties}
            className="group/card relative flex flex-col rounded-2xl border border-line-ink p-[clamp(1.5rem,3vw,2.5rem)] transition-colors duration-500 hover:border-on-ink-3 hover:bg-white/[0.03]"
          >
            <div className="flex items-start justify-between gap-6">
              <Logo job={job} />
              <a
                href={job.companyUrl}
                target="_blank"
                rel="noopener"
                aria-label={`${job.company} website`}
                className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-line-ink text-lg transition-all duration-500 after:absolute after:inset-0 after:content-[''] group-hover/card:border-signal group-hover/card:bg-signal group-hover/card:text-[#0f0f0d]"
              >
                ↗
              </a>
            </div>

            <p className="mt-6 text-[1.0625rem] text-on-ink-2">{job.blurb}</p>

            <h3 className="semi-wide mt-[clamp(2.5rem,6vw,4.5rem)] text-[clamp(1.9rem,3.4vw,3rem)] font-semibold leading-[1] tracking-[-0.045em]">
              {job.title}
              <span className="sr-only"> at {job.company}</span>
            </h3>
            <p className="mono mt-3 text-on-ink-3">
              {job.period} · Previously {job.previously}
            </p>

            <p className="mt-6 max-w-[54ch] leading-relaxed text-on-ink-2">{job.body}</p>

            <div className="mt-auto flex flex-wrap items-center justify-between gap-x-6 gap-y-4 pt-8">
              <ul className="flex flex-wrap gap-2" aria-label="Focus areas">
                {job.tags.map((t) => (
                  <li key={t} className="mono rounded-full border border-line-ink px-3 py-1.5 text-on-ink-2">{t}</li>
                ))}
              </ul>
              {job.link && (
                <a href={job.link.href} target="_blank" rel="noopener" className="mono relative z-10 inline-flex items-center gap-2 text-on-ink">
                  <span className="u-link">{job.link.label}</span> ↗
                </a>
              )}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
