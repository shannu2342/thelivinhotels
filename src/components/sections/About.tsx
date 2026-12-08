import { images } from "../../data/images";
import { LivinMark } from "../LivinMark";
import { Reveal } from "../Reveal";
import { SiteImage } from "../SiteImage";
import { ValueIcon } from "../ValueIcon";

export function About() {
  return (
    <section id="about" className="relative overflow-hidden bg-cream py-16 sm:py-24">
      <LivinMark className="pointer-events-none absolute -right-24 -top-24 w-96 text-taupe/40" />
      <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:items-center">
        <Reveal>
          <p className="eyebrow text-gold">About The Livin</p>
          <h2 className="mt-5 font-display text-4xl font-medium leading-tight text-forest sm:text-5xl">
            A boutique hotel within the corporate epicentre
          </h2>
          <p className="mt-5 text-base leading-relaxed text-forest/80">
            The Livin is a boutique hotel brand designed for the modern business traveller. We deliver seamless stays that bridge comfort and efficiency, offering pristine accommodations in strategic locations across Hyderabad’s corporate epicentres.
          </p>
          <p className="mt-5 text-base leading-relaxed text-forest/80">
            With thoughtfully designed rooms, premium amenities, and personalised service, every visit is a testament to refined hospitality.
          </p>
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            <div className="border-l-2 border-gold pl-5">
              <div className="flex items-center gap-2.5">
                <ValueIcon name="eye" className="h-5 w-5 shrink-0 text-gold" />
                <h3 className="font-display text-2xl font-medium italic text-forest">Our Vision</h3>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-forest/75">
                To become the preferred choice for discerning business travellers seeking exceptional value, comfort, and convenience across our expanding network of hotels.
              </p>
            </div>
            <div className="border-l-2 border-midnight pl-5">
              <div className="flex items-center gap-2.5">
                <ValueIcon name="badge" className="h-5 w-5 shrink-0 text-gold" />
                <h3 className="font-display text-2xl font-medium italic text-forest">Our Mission</h3>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-forest/75">
                To consistently deliver superior hospitality experiences by combining affordability with premium amenities, personalised service, and strategic locations.
              </p>
            </div>
          </div>
        </Reveal>
        <Reveal delay={150} className="relative">
          <div className="grid min-h-[26rem] grid-cols-5 grid-rows-2 gap-3 sm:min-h-[32rem] sm:gap-4">
            <div className="relative col-span-3 row-span-2 overflow-hidden">
              <SiteImage
                src={images.aboutRoomWorkspace}
                alt="Indian business professional working at an executive room desk at The Livin Hotels, Hyderabad"
                className="absolute inset-0 h-full w-full object-cover"
              />
            </div>
            <div className="relative col-span-2 row-span-1 overflow-hidden">
              <SiteImage
                src={images.aboutReceptionWelcome}
                alt="Indian guests and international visitors welcomed at The Livin Hotels reception in Hyderabad"
                className="absolute inset-0 h-full w-full object-cover"
              />
            </div>
            <div className="relative col-span-2 row-span-1 overflow-hidden">
              <SiteImage
                src={images.aboutBreakfastLounge}
                alt="Indian and international business travellers at the breakfast lounge at The Livin Hotels, Hyderabad"
                className="absolute inset-0 h-full w-full object-cover"
              />
            </div>
          </div>
          <div className="absolute -bottom-6 -left-6 z-10 hidden bg-forest p-6 sm:block">
            <p className="font-display text-2xl italic leading-snug text-taupe">
              “Every visit is a testament
              <br />
              of refined hospitality.”
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
