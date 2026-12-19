import Image from "next/image";
import HeroName from "./HeroName";
import Waveform from "./Waveform";
import { Globe } from "./Icons";
import { hero } from "@/lib/site";

const d = (s: string) => ({ "--d": s }) as React.CSSProperties;

export default function Hero() {
  return (
    <section id="top" aria-label="Introduction" className="relative flex min-h-[100svh] flex-col pt-16">
      <div className="gutter grid grid-cols-12 items-end gap-x-6 gap-y-8 pt-[clamp(1.5rem,5vh,4rem)]">
        <div className="col-span-12 md:col-span-9 lg:col-span-8">
          <p className="mono fade-in flex items-center gap-3 text-ink-3" style={d("0.3s")}>
            <Image
              src="/Headshot.png"
              alt=""
              width={40}
              height={40}
              className="h-10 w-10 rounded-full object-cover object-[50%_25%] md:hidden"
            />
            <Globe className="hidden md:block" />
            Abu Dhabi, UAE
          </p>
          <p
            className="fade-in semi-wide mt-5 max-w-[15ch] text-[clamp(2.1rem,4.8vw,4.6rem)] font-semibold leading-[0.98] tracking-[-0.045em] text-balance"
            style={d("0.45s")}
          >
            {hero.statement.replace(", and the teams that ship them.", "")},{" "}
            <span className="underline decoration-signal decoration-[0.07em] underline-offset-[0.1em]">
              and the teams that ship them.
            </span>
          </p>
          <p className="fade-in mt-5 max-w-[44ch] text-[clamp(1rem,1.3vw,1.125rem)] leading-relaxed text-ink-2" style={d("0.6s")}>
            {hero.sub}
          </p>
        </div>

        <figure
          className="fade-in group hidden md:col-span-3 md:col-start-10 md:block lg:col-span-2 lg:col-start-11"
          style={d("0.75s")}
        >
          <div className="relative aspect-[4/5] overflow-hidden rounded-[4px] bg-paper-2">
            <Image
              src="/Headshot.png"
              alt="Isaam Ansari speaking on stage with a microphone"
              fill
              priority
              sizes="(min-width: 1024px) 16vw, 24vw"
              className="headshot object-cover object-[50%_30%] mix-blend-multiply grayscale contrast-[1.15] transition-[filter,transform] duration-700 ease-out group-hover:scale-[1.03] group-hover:grayscale-0 group-hover:mix-blend-normal"
            />
          </div>
        </figure>
      </div>

      <div className="fade-in relative min-h-[96px] flex-1" style={d("0.9s")}>
        <Waveform />
      </div>

      <div
        className="gutter mono fade-in flex flex-wrap items-center justify-between gap-x-6 gap-y-1 border-t border-line py-3 text-ink-3"
        style={d("1s")}
      >
        <span>Engineering leadership</span>
        <span className="hidden sm:inline">AI products</span>
        <span className="hidden md:inline">Abu Dhabi ↔ Islamabad</span>
        <a href="#about" className="u-link text-ink">Scroll ↓</a>
      </div>

      <HeroName />
    </section>
  );
}
