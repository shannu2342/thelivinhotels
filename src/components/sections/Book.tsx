import { images } from "../../data/images";
import { contact, telHref } from "../../data/site";
import { Icon } from "../Icon";
import { Reveal } from "../Reveal";
import { SiteImage } from "../SiteImage";
import { asset } from "../../lib/asset";

export function Book() {
  return (
    <section id="book" className="relative overflow-hidden bg-forest-deep">
      <SiteImage
        src={images.facadeDay}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover opacity-25"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-forest-deep/70 via-transparent to-forest-deep/80" />
      <div className="relative mx-auto max-w-4xl px-5 py-28 text-center sm:px-8 sm:py-36">
        <Reveal>
          <img
            src={asset("/brand/mark-taupe.svg")}
            alt=""
            width={72}
            height={67}
            loading="lazy"
            className="mx-auto mb-8 h-16 w-auto"
          />
          <h2 className="font-display text-4xl font-medium leading-tight text-cream sm:text-6xl">
            Your next stay,
            <br />
            <em className="text-gold-light">thoughtfully arranged</em>
          </h2>
          <p className="mx-auto mt-7 max-w-xl text-base leading-relaxed text-taupe/85">
            Speak directly with our reservations team — for tonight, next month, or a corporate account for your whole company.
          </p>
          <div className="mt-11 flex flex-wrap items-center justify-center gap-4">
            <a
              href={telHref(contact.phoneReservations[0])}
              className="inline-flex items-center gap-2.5 bg-gold-light px-9 py-4 text-xs font-semibold uppercase tracking-[0.22em] text-forest transition-colors hover:bg-taupe"
            >
              <Icon name="phone" className="h-4 w-4" />
              Call {contact.phoneReservations[0]}
            </a>
            <a
              href={`mailto:${contact.email}`}
              className="inline-flex items-center gap-2.5 border border-taupe/60 px-9 py-4 text-xs font-semibold uppercase tracking-[0.22em] text-taupe transition-colors hover:border-taupe hover:bg-taupe/10"
            >
              <Icon name="email" className="h-4 w-4" />
              Email Reservations
            </a>
          </div>
          <p className="mt-8 text-xs uppercase tracking-[0.2em] text-taupe/60">
            Also on {"+91-8125-666-242 / 243"} · Corporate desk{" "}
            {contact.phoneCorporate}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
