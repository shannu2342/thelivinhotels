import { Link } from "react-router";
import { locations } from "../../data/site";
import { Icon } from "../Icon";
import { LivinMark } from "../LivinMark";
import { Reveal } from "../Reveal";
import { SiteImage } from "../SiteImage";

export function Locations() {
  return (
    <section id="locations" className="bg-taupe-light py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="max-w-2xl">
          <p className="eyebrow text-gold">Livin Branches</p>
          <h2 className="mt-5 font-display text-4xl font-medium leading-tight text-forest sm:text-5xl">
            Rooted in Hyderabad’s business districts
          </h2>
          <p className="mt-6 text-base leading-relaxed text-forest/75">
            Stay at the heart of it all — work, meet, dine, unwind. Each Livin address is chosen for seamless access to the city’s major business hubs and lifestyle destinations.
          </p>
        </Reveal>
        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {locations.map((location, index) => (
            <Reveal key={location.name} delay={index * 120}>
              <article className="group flex h-full flex-col bg-cream shadow-sm transition-shadow hover:shadow-xl">
                <div className="relative aspect-[4/3] overflow-hidden bg-taupe-light">
                  {location.image ? (
                    <SiteImage
                      src={location.image}
                      alt={`${location.name} boutique business hotel in ${location.area}, Hyderabad`}
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center">
                      <LivinMark className="w-28 text-taupe/60" />
                    </div>
                  )}
                  <span
                    className={`absolute left-4 top-4 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] ${location.status === "open" ? "bg-gold-light text-forest" : "bg-midnight text-taupe"}`}
                  >
                    {location.status === "open" ? "Now Open" : "Coming Soon"}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-7">
                  <h3 className="font-display text-2xl font-medium text-forest">{location.name}</h3>
                  <p className="mt-1 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-gold">
                    <Icon name="map-pin" className="h-3.5 w-3.5" />
                    {location.area}
                  </p>
                  <p className="mt-4 flex-1 text-sm leading-relaxed text-forest/75">{location.description}</p>
                  {location.status === "open" ? (
                    <Link
                      to={`/locations/${location.slug}`}
                      className="mt-6 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-forest transition-colors hover:text-gold"
                    >
                      Explore this hotel
                      <Icon name="arrow-right" className="h-3.5 w-3.5" />
                    </Link>
                  ) : (
                    <span className="mt-6 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-forest/40">
                      Coming Soon
                    </span>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
