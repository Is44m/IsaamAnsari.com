import Image from "next/image";
import { testimonial as t } from "@/lib/site";

export default function Testimonial() {
  return (
    <section aria-label="Testimonial" className="gutter py-[clamp(5rem,10vw,9rem)]">
      <div className="grid grid-cols-12 gap-x-6">
        <figure className="col-span-12 md:col-span-9 md:col-start-4" data-reveal>
          <blockquote className="semi-wide relative text-[clamp(1.5rem,3.1vw,2.75rem)] font-medium leading-[1.15] tracking-[-0.03em] text-balance">
            <span aria-hidden className="wide absolute -left-[0.05em] -top-[0.55em] text-[2.6em] font-extrabold leading-none text-signal md:-left-[0.6em]">
              “
            </span>
            <p className="relative">{t.quote}</p>
          </blockquote>
          <figcaption className="mt-10 flex items-center gap-4">
            <Image src={t.photo} alt={t.name} width={52} height={52} className="h-[52px] w-[52px] rounded-full object-cover grayscale" />
            <div>
              <p className="font-semibold tracking-[-0.01em]">{t.name}</p>
              <p className="mono mt-0.5 text-ink-3">
                {t.title} · <time dateTime="2024-06">{t.date}</time>
              </p>
            </div>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
