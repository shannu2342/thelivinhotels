import { useParams } from "react-router";
import { Reveal } from "../components/Reveal";
import { SiteImage } from "../components/SiteImage";
import { JsonLd } from "../components/JsonLd";
import { LivinMark } from "../components/LivinMark";
import { Icon } from "../components/Icon";
import { AmenityGrid } from "../components/AmenityGrid";
import { ValueIcon } from "../components/ValueIcon";
import { Seo } from "../components/Seo";
import { Book } from "../components/sections/Book";
import { NotFoundPage } from "./NotFoundPage";
import { contact, getLocationBySlug, telHref } from "../data/site";
import { locationJsonLd } from "../lib/seo";

export function LocationDetailPage() {
  const { slug } = useParams();
  const location = slug ? getLocationBySlug(slug) : undefined;
  if (!location) return <NotFoundPage />;
  const comingSoon = location.status === "coming-soon";

  return (
    <>
      <Seo
        title={location.name}
        description={`${location.description} Book direct at ${location.name}, a boutique business hotel in ${location.area}.`}
        path={`/locations/${location.slug}`}
        keywords={[location.name, "business hotel Hyderabad", location.area, "boutique hotel", "corporate stay Hyderabad"]}
        ogImage={location.image ?? "/images/facade-sunset.jpg"}
      />
      <JsonLd data={locationJsonLd(location)} />
      <main className="flex-grow pt-16 bg-cream text-forest">
        <section className="relative h-[60vh] min-h-[400px] overflow-hidden bg-forest">
          {location.image ? (
            <SiteImage
              src={location.image}
              alt={`${location.name} boutique business hotel in ${location.area}, Hyderabad`}
              priority
              className="absolute inset-0 h-full w-full object-cover opacity-60"
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center bg-forest-deep">
              <LivinMark className="w-48 text-taupe/15" />
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-forest/90 via-forest/30 to-black/30" />
          <div className="absolute inset-x-0 bottom-0 py-16">
            <div className="mx-auto max-w-7xl px-5 sm:px-8">
              <Reveal>
                <span
                  className={`inline-block px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] mb-4 ${comingSoon ? "bg-midnight text-taupe" : "bg-gold-light text-forest"}`}
                >
                  {comingSoon ? "Coming Soon" : "Now Open"}
                </span>
                <h1 className="font-display text-4xl font-medium leading-tight text-cream sm:text-6xl">{location.name}</h1>
                <p className="mt-2 flex items-center gap-1.5 text-xs uppercase tracking-[0.2em] text-gold-light">
                  <Icon name="map-pin" className="h-3.5 w-3.5" />
                  {location.area}
                </p>
              </Reveal>
            </div>
          </div>
        </section>
        <section className="py-20">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="grid gap-16 lg:grid-cols-[1.3fr_1fr]">
              <Reveal>
                <div>
                  <h2 className="font-display text-3xl font-medium text-forest">
                    Refined boutique living in {location.name.replace("The Livin ", "")}
                  </h2>
                  <p className="mt-6 text-base leading-relaxed text-forest/80">{location.description}</p>
                  <div className="mt-8 border-t border-forest/10 pt-8">
                    <h3 className="font-display text-xl font-medium text-forest mb-4">Prime Amenities Included</h3>
                    <AmenityGrid
                      amenities={["Proper Writing Desk", "High-speed Wi-Fi", "Complimentary Breakfast", "Daily Housekeeping"]}
                    />
                  </div>
                </div>
              </Reveal>
              <Reveal delay={120}>
                <div className="bg-taupe-light/40 border border-taupe/20 p-8">
                  <h3 className="font-display text-2xl font-medium text-forest mb-6">Branch Details</h3>
                  <div className="space-y-6 text-sm text-forest/80">
                    <div>
                      <h4 className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-wider text-gold">
                        <Icon name="map-pin" className="h-3.5 w-3.5" />
                        Location Neighborhood
                      </h4>
                      <p className="mt-1">{location.area}</p>
                    </div>
                    <div>
                      <h4 className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-wider text-gold">
                        <Icon name="phone" className="h-3.5 w-3.5" />
                        Reservations
                      </h4>
                      <p className="mt-1 flex items-center gap-2">
                        <Icon name="phone" className="h-3.5 w-3.5 shrink-0 text-gold" />
                        <a href={telHref(contact.phoneReservations[0])} className="hover:text-gold transition-colors font-semibold">
                          {contact.phoneReservations[0]}
                        </a>
                      </p>
                      <p className="mt-1 flex items-center gap-2">
                        <Icon name="email" className="h-3.5 w-3.5 shrink-0 text-gold" />
                        <a href={`mailto:${contact.email}`} className="hover:text-gold transition-colors font-semibold">
                          {contact.email}
                        </a>
                      </p>
                    </div>
                    <div>
                      <h4 className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-wider text-gold">
                        <ValueIcon name={comingSoon ? "clock" : "badge"} className="h-3.5 w-3.5" />
                        Status
                      </h4>
                      <p className="mt-1 font-semibold">
                        {comingSoon
                          ? "Under development — opening plans will be released soon."
                          : "Fully operational with premium corporate support."}
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </section>
        <Book />
      </main>
    </>
  );
}
