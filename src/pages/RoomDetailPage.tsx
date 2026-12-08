import { Link, useParams } from "react-router";
import { Reveal } from "../components/Reveal";
import { SiteImage } from "../components/SiteImage";
import { Book } from "../components/sections/Book";
import { JsonLd } from "../components/JsonLd";
import { Icon } from "../components/Icon";
import { Seo } from "../components/Seo";
import { AmenityGrid } from "../components/AmenityGrid";
import { NotFoundPage } from "./NotFoundPage";
import { contact, getRoomBySlug, roomAmenities, telHref } from "../data/site";
import { roomJsonLd } from "../lib/seo";

export function RoomDetailPage() {
  const { slug } = useParams();
  const room = slug ? getRoomBySlug(slug) : undefined;

  return room ? (
    <>
      <Seo
        title={room.name}
        description={`${room.description} ${room.size} rooms with free breakfast, Wi-Fi, and work desk at The Livin Hotels, Hyderabad.`}
        path={`/room-formats/${room.slug}`}
        keywords={[room.name, "business hotel room Hyderabad", room.size, ...room.tags]}
        ogImage={room.image}
      />
      <JsonLd data={roomJsonLd(room)} />
      <main className="flex-grow pt-16 bg-cream text-forest">
        <section className="relative h-[55vh] min-h-[380px] overflow-hidden bg-forest">
          <SiteImage
            src={room.image}
            alt={`${room.name} at The Livin Hotels — ${room.size} business hotel room in Hyderabad`}
            priority
            className="absolute inset-0 h-full w-full object-cover opacity-65"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-forest/90 via-forest/30 to-black/30" />
          <div className="absolute inset-x-0 bottom-0 py-16">
            <div className="mx-auto max-w-7xl px-5 sm:px-8">
              <Reveal>
                <div className="flex flex-wrap gap-2 mb-4">
                  {room.tags.map((tag) => (
                    <span
                      key={tag}
                      className="border border-gold-light/40 bg-forest/40 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-gold-light"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <h1 className="font-display text-4xl font-medium leading-tight text-cream sm:text-6xl">{room.name}</h1>
                <p className="mt-2 text-xs uppercase tracking-[0.2em] text-gold-light">Room format size · {room.size}</p>
              </Reveal>
            </div>
          </div>
        </section>
        <section className="py-20">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="grid gap-16 lg:grid-cols-[1.3fr_1fr] lg:items-start">
              <Reveal>
                <div>
                  <h2 className="font-display text-3xl font-medium text-forest">Thoughtfully designed, pristine accommodation</h2>
                  <p className="mt-6 text-base leading-relaxed text-forest/80">{room.description}</p>
                  <div className="mt-6 p-5 bg-taupe-light/30 border border-taupe/15">
                    <p className="text-sm leading-relaxed text-forest/90">
                      <span className="font-semibold text-gold">Perfect for:</span> {room.perfectFor}
                    </p>
                  </div>
                  <h3 className="font-display text-2xl font-medium text-forest mt-12 mb-6">Included Amenities</h3>
                  <AmenityGrid amenities={roomAmenities} />
                </div>
              </Reveal>
              <Reveal delay={120}>
                <div className="bg-forest text-taupe p-8 sm:p-10 shadow-xl border border-taupe/10">
                  <h3 className="font-display text-2xl font-medium text-cream mb-2">Book This Format</h3>
                  <p className="text-xs text-taupe/60 uppercase tracking-widest mb-8">Direct reservation desk</p>
                  <div className="space-y-6 text-sm mb-10">
                    <p className="leading-relaxed text-taupe/80">
                      We offer preferred pricing for direct bookings, corporate accounts, and extended company travel.
                    </p>
                    <div className="border-t border-taupe/15 pt-6 space-y-4">
                      <div>
                        <h4 className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-wider text-gold-light">
                          <Icon name="phone" className="h-3.5 w-3.5" />
                          Call Desk
                        </h4>
                        <p className="mt-1 font-semibold text-cream">
                          <a href={telHref(contact.phoneReservations[0])} className="hover:text-gold-light transition-colors">
                            {contact.phoneReservations[0]}
                          </a>
                        </p>
                      </div>
                      <div>
                        <h4 className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-wider text-gold-light">
                          <Icon name="email" className="h-3.5 w-3.5" />
                          Email Address
                        </h4>
                        <p className="mt-1 font-semibold text-cream">
                          <a href={`mailto:${contact.email}`} className="hover:text-gold-light transition-colors">
                            {contact.email}
                          </a>
                        </p>
                      </div>
                    </div>
                  </div>
                  <Link
                    to="/contact"
                    className="block w-full text-center bg-gold-light hover:bg-taupe text-forest py-4 text-xs font-semibold uppercase tracking-[0.2em] transition-colors focus:outline-none"
                  >
                    Send Reservation Enquiry
                  </Link>
                </div>
              </Reveal>
            </div>
          </div>
        </section>
        <Book />
      </main>
    </>
  ) : (
    <NotFoundPage />
  );
}
