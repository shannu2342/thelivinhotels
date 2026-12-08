import { Reveal } from "../Reveal";
import { asset } from "../../lib/asset";

type Logo = { src: string; alt: string; width: number; height: number };

const otaLogos: Logo[] = [
  { src: "/ota/makemytrip.svg", alt: "MakeMyTrip", width: 140, height: 40 },
  { src: "/ota/goibibo.svg", alt: "Goibibo", width: 130, height: 39 },
  { src: "/ota/agoda.svg", alt: "Agoda", width: 120, height: 35 },
  { src: "/ota/expedia.svg", alt: "Expedia", width: 130, height: 39 },
  { src: "/ota/cleartrip.svg", alt: "Cleartrip", width: 130, height: 36 },
];

const partnerLogos: Logo[] = [
  { src: "/partners/axis-bank.svg", alt: "Axis Bank", width: 110, height: 32 },
  { src: "/partners/hdfc-bank.svg", alt: "HDFC Bank", width: 120, height: 32 },
  { src: "/partners/loreal.svg", alt: "L'Oréal", width: 120, height: 32 },
  { src: "/partners/philips.svg", alt: "Philips", width: 110, height: 32 },
  { src: "/partners/godrej.png", alt: "Godrej", width: 120, height: 32 },
  { src: "/partners/blue-star.png", alt: "Blue Star", width: 120, height: 32 },
  { src: "/partners/realme.svg", alt: "realme", width: 110, height: 32 },
  { src: "/partners/ultratech-cement.png", alt: "UltraTech Cement", width: 140, height: 32 },
  { src: "/partners/kia.svg", alt: "Kia", width: 90, height: 32 },
  { src: "/partners/jsw-cement.png", alt: "JSW Cement", width: 110, height: 32 },
  { src: "/partners/itc.svg", alt: "ITC Limited", width: 90, height: 32 },
  { src: "/partners/pine-labs.png", alt: "Pine Labs", width: 120, height: 32 },
  { src: "/partners/lodha.png", alt: "Lodha", width: 110, height: 32 },
  { src: "/partners/icici-bank.svg", alt: "ICICI Prudential", width: 120, height: 32 },
  { src: "/partners/reliance.svg", alt: "Reliance", width: 110, height: 32 },
  { src: "/partners/indianoil.svg", alt: "IndianOil", width: 120, height: 32 },
  { src: "/partners/mankind.png", alt: "Mankind", width: 120, height: 32 },
  { src: "/partners/xiaomi.svg", alt: "Xiaomi", width: 100, height: 32 },
  { src: "/partners/airtel.svg", alt: "Airtel", width: 100, height: 32 },
  { src: "/partners/nmdc.svg", alt: "NMDC", width: 110, height: 32 },
];

function PartnerLogo({ logo }: { logo: Logo }) {
  return (
    <img
      src={asset(logo.src)}
      alt={logo.alt}
      width={logo.width}
      height={logo.height}
      loading="lazy"
      decoding="async"
      className="h-7 w-auto shrink-0 opacity-75 transition-opacity hover:opacity-100 sm:h-8"
    />
  );
}

export function Partners() {
  return (
    <section className="bg-cream pt-16 sm:pt-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="text-center">
          <p className="eyebrow text-gold">Booking Channels</p>
          <h2 className="mx-auto mt-5 max-w-2xl font-display text-4xl font-medium leading-tight text-forest">
            Book direct, or find us on the platforms you already use
          </h2>
        </Reveal>
        <Reveal delay={100}>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-x-14 gap-y-8">
            {otaLogos.map((logo) => (
              <img
                key={logo.alt}
                src={asset(logo.src)}
                alt={logo.alt}
                width={logo.width}
                height={logo.height}
                loading="lazy"
                decoding="async"
                className="h-8 w-auto opacity-90 transition-opacity hover:opacity-100 sm:h-9"
              />
            ))}
          </div>
        </Reveal>
      </div>
      <Reveal delay={150}>
        <div className="mt-14 border-y border-taupe bg-taupe-light py-8">
          <p className="eyebrow mb-8 text-center text-forest/60">
            Trusted by leading corporate partners for seamless team accommodation
          </p>
          <div className="overflow-hidden" aria-hidden="true">
            <div className="marquee-track flex w-max items-center gap-14 px-6">
              {[...partnerLogos, ...partnerLogos].map((logo, index) => (
                <PartnerLogo key={`${logo.alt}-${index}`} logo={logo} />
              ))}
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
