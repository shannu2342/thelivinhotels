import { faqs } from "../../data/site";
import { Icon } from "../Icon";
import { Reveal } from "../Reveal";

export function Faq() {
  return (
    <section className="bg-taupe-light pb-16 sm:pb-24">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 pt-10 sm:px-8 sm:pt-12 lg:grid-cols-[1fr_1.6fr]">
        <Reveal>
          <p className="eyebrow text-gold">Good to know</p>
          <h2 className="mt-5 font-display text-4xl font-medium leading-tight text-forest sm:text-5xl">
            Frequently asked questions
          </h2>
          <p className="mt-6 text-base leading-relaxed text-forest/75">
            Can’t find what you’re looking for? Call our reservations team on{" "}
            <a
              href="tel:+918125666241"
              className="inline-flex items-center gap-1.5 font-semibold text-forest underline decoration-gold underline-offset-4"
            >
              <Icon name="phone" className="h-4 w-4 text-gold" />
              +91-8125-666-241
            </a>{" "}
            — we’re available around the clock.
          </p>
        </Reveal>
        <Reveal delay={120}>
          <div className="divide-y divide-taupe border-y border-taupe">
            {faqs.map((faq) => (
              <details key={faq.question} className="faq group py-2">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-4 text-left">
                  <span className="font-display text-xl font-medium text-forest sm:text-2xl">{faq.question}</span>
                  <span
                    className="faq-icon flex h-8 w-8 shrink-0 items-center justify-center border border-forest/30 text-forest transition-transform duration-300"
                    aria-hidden="true"
                  >
                    <Icon name="plus" className="h-4 w-4" />
                  </span>
                </summary>
                <p className="max-w-3xl pb-6 text-sm leading-relaxed text-forest/75">{faq.answer}</p>
              </details>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
