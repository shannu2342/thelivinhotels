import { images } from "../../data/images";
import type { ValueIconName } from "../../data/site";
import { AmenityIcon } from "../AmenityIcon";
import { Reveal } from "../Reveal";
import { SiteImage } from "../SiteImage";
import { ValueIcon } from "../ValueIcon";

type ExperienceFeature = {
  title: string;
  text: string;
  icon: { type: "amenity"; name: string } | { type: "value"; name: ValueIconName };
};

const features: ExperienceFeature[] = [
  {
    title: "Complimentary Breakfast",
    text: "Included with every room, every day of your stay — no packages, no add-ons.",
    icon: { type: "amenity", name: "Free Breakfast" },
  },
  {
    title: "Work-ready Rooms",
    text: "A proper desk, high-speed Wi-Fi, and power back-up, so a full working day from your room feels natural.",
    icon: { type: "amenity", name: "Work Desk" },
  },
  {
    title: "Daily Housekeeping",
    text: "Pristine, quietly maintained spaces refreshed every day by a team that pays attention.",
    icon: { type: "amenity", name: "Daily Housekeeping" },
  },
  {
    title: "24/7 Front Desk",
    text: "Round-the-clock service delivered by a dedicated team — arrive at midnight, check out at dawn.",
    icon: { type: "value", name: "clock" },
  },
];

export function Experience() {
  return (
    <section id="experience" className="bg-cream py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <Reveal className="order-2 lg:order-1">
            <div className="grid min-h-[28rem] grid-cols-6 grid-rows-6 gap-3 sm:min-h-[34rem] sm:gap-4">
              <div className="relative col-span-3 row-span-3 overflow-hidden">
                <SiteImage
                  src={images.staffWelcome}
                  alt="The Livin Hotels team welcoming a business traveller at check-in"
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </div>
              <div className="relative col-span-3 row-span-3 col-start-4 row-start-2 overflow-hidden">
                <SiteImage
                  src={images.roomExecutive}
                  alt="Executive room interior with king-size bed and work desk at The Livin Hotels"
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </div>
              <div className="relative col-span-2 row-span-3 row-start-4 overflow-hidden">
                <SiteImage
                  src={images.aboutBreakfastLounge}
                  alt="Business travellers at the complimentary breakfast lounge at The Livin Hotels, Hyderabad"
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </div>
              <div className="relative col-span-3 row-span-2 col-start-3 row-start-5 overflow-hidden">
                <SiteImage
                  src={images.aboutRoomWorkspace}
                  alt="Business professional working at an executive room desk at The Livin Hotels, Hyderabad"
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </div>
            </div>
          </Reveal>
          <Reveal delay={120} className="order-1 lg:order-2">
            <p className="eyebrow text-gold">The Livin Experience</p>
            <h2 className="mt-5 font-display text-4xl font-medium leading-tight text-forest sm:text-5xl">
              Everything you need. Nothing you don’t.
            </h2>
            <p className="mt-6 text-base leading-relaxed text-forest/75">
              The Livin delivers boutique hospitality where it matters most: comfort, functionality, and business convenience. A premium yet practical stay experience designed for the modern professional.
            </p>
            <dl className="mt-8 grid gap-x-8 gap-y-6 sm:grid-cols-2">
              {features.map((feature) => (
                <div key={feature.title}>
                  <dt className="flex items-center gap-2.5 font-display text-xl font-semibold text-forest">
                    {feature.icon.type === "amenity" ? (
                      <AmenityIcon amenity={feature.icon.name} className="h-5 w-5 shrink-0 text-gold" />
                    ) : (
                      <ValueIcon name={feature.icon.name} className="h-5 w-5 shrink-0 text-gold" />
                    )}
                    {feature.title}
                  </dt>
                  <dd className="mt-2 text-sm leading-relaxed text-forest/70">{feature.text}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
