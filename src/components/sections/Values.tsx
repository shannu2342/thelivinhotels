import { values } from "../../data/site";
import { Icon } from "../Icon";
import { LivinMark } from "../LivinMark";
import { Reveal } from "../Reveal";
import { ValueIcon } from "../ValueIcon";

export function Values() {
  return (
    <section className="relative overflow-hidden bg-cream py-16 text-forest sm:py-24">
      <LivinMark className="pointer-events-none absolute -bottom-40 -left-40 w-[34rem] text-taupe/50" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="max-w-2xl">
          <p className="eyebrow text-gold">Why The Livin</p>
          <h2 className="mt-5 font-display text-4xl font-medium leading-tight text-forest sm:text-5xl">
            The standards behind every stay
          </h2>
        </Reveal>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
          {values.map((value, index) => (
            <Reveal key={value.title} delay={index * 80} className="h-full">
              <div className="flex h-full flex-col gap-4 bg-taupe p-8 transition-colors hover:bg-gold-light/70">
                <ValueIcon name={value.icon} className="h-9 w-9 text-gold" />
                <h3 className="font-display text-2xl font-medium text-forest">{value.title}</h3>
                <p className="text-sm leading-relaxed text-forest/75">{value.description}</p>
              </div>
            </Reveal>
          ))}
          <Reveal delay={values.length * 80} className="h-full">
            <a
              href="#book"
              className="flex h-full flex-col justify-center gap-3 bg-gold-light p-8 text-forest transition-colors hover:bg-gold"
            >
              <span className="font-display text-3xl font-medium leading-tight">Experience it yourself</span>
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em]">
                Book a stay
                <Icon name="arrow-right" className="h-3.5 w-3.5" />
              </span>
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
