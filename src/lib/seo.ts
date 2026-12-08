import { contact, faqs, locations, roomAmenities, type Location, type Room } from "../data/site";

export const SITE_URL = "https://www.thelivinhotels.com";
export const SITE_NAME = "The Livin Hotels";
export const DEFAULT_OG_IMAGE = "/images/facade-sunset.jpg";

const BRAND_NAME = "The Livin Hotels";
const ORG_NAME = contact.company;
const HOTEL_AMENITIES = ["Free Wi-Fi", "Free Breakfast", "Daily Housekeeping", "Work Desk", "Power Back-up"];
const CHECKIN_TIME = "14:00";
const CHECKOUT_TIME = "12:00";
const OTAS = ["MakeMyTrip", "Goibibo", "Agoda", "Cleartrip", "Expedia"];

export function absoluteUrl(path: string, base = SITE_URL) {
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
}

function hotelAddress(location: Location) {
  if (location.slug === "road-no-44-jubilee-hills-hyderabad") {
    return {
      streetAddress: "Plot No.769/A, CBI Colony, Road No.44, Jubilee Hills",
      addressLocality: "Hyderabad",
      postalCode: "500033",
      addressCountry: "IN",
    };
  }
  if (location.slug === "hi-tech-city-madhapur-hyderabad") {
    return { streetAddress: "Hitech City, Madhapur", addressLocality: "Hyderabad", addressCountry: "IN" };
  }
  return { streetAddress: "Financial District, Gachibowli", addressLocality: "Hyderabad", addressCountry: "IN" };
}

function organization() {
  return {
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: ORG_NAME,
    legalName: ORG_NAME,
    url: SITE_URL,
    logo: absoluteUrl("/brand/mark-green.svg"),
    email: contact.email,
    telephone: contact.phoneCorporate,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Plot No.769/A, CBI Colony, Road No.44, Jubilee Hills",
      addressLocality: "Hyderabad",
      postalCode: "500033",
      addressCountry: "IN",
    },
    brand: { "@type": "Brand", name: BRAND_NAME },
  };
}

function website() {
  return {
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: BRAND_NAME,
    url: SITE_URL,
    description:
      "Boutique business hotels in Hyderabad with pristine rooms, premium amenities, and personalised service.",
    publisher: { "@id": `${SITE_URL}/#organization` },
    inLanguage: "en-IN",
    potentialAction: {
      "@type": "SearchAction",
      target: { "@type": "EntryPoint", urlTemplate: `${SITE_URL}/locations?q={search_term_string}` },
      "query-input": "required name=search_term_string",
    },
  };
}

function hotel(location: Location) {
  const address = hotelAddress(location);
  return {
    "@type": "Hotel",
    "@id": `${SITE_URL}/locations/${location.slug}#hotel`,
    name: location.name,
    brand: { "@type": "Brand", name: BRAND_NAME },
    description: location.description,
    address: { "@type": "PostalAddress", ...address },
    telephone: contact.phoneReservations[0],
    email: contact.email,
    url: `${SITE_URL}/locations/${location.slug}`,
    ...(location.image ? { image: absoluteUrl(location.image) } : {}),
    checkinTime: CHECKIN_TIME,
    checkoutTime: CHECKOUT_TIME,
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      opens: "00:00",
      closes: "23:59",
    },
    amenityFeature: HOTEL_AMENITIES.map((name) => ({ "@type": "LocationFeatureSpecification", name })),
    ...(location.status === "open"
      ? {
          makesOffer: OTAS.map((name) => ({
            "@type": "Offer",
            name: `Book on ${name}`,
            seller: { "@type": "Organization", name },
          })),
        }
      : {}),
  };
}

export type Crumb = { name: string; path: string };

function breadcrumbs(items: Crumb[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}

export const siteJsonLd = { "@context": "https://schema.org", "@graph": [organization(), website()] };

export function homeJsonLd() {
  const flagship = locations.find((l) => l.slug === "road-no-44-jubilee-hills-hyderabad");
  return {
    "@context": "https://schema.org",
    "@graph": [
      organization(),
      website(),
      ...(flagship ? [hotel(flagship)] : []),
      {
        "@type": "FAQPage",
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: f.question,
          acceptedAnswer: { "@type": "Answer", text: f.answer },
        })),
      },
    ],
  };
}

export function locationJsonLd(location: Location) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      organization(),
      website(),
      hotel(location),
      breadcrumbs([
        { name: "Home", path: "/" },
        { name: "Locations", path: "/locations" },
        { name: location.name, path: `/locations/${location.slug}` },
      ]),
    ],
  };
}

export function roomJsonLd(room: Room) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      organization(),
      website(),
      {
        "@type": "HotelRoom",
        "@id": `${SITE_URL}/room-formats/${room.slug}#room`,
        name: room.name,
        description: room.description,
        image: absoluteUrl(room.image),
        occupancy: { "@type": "QuantitativeValue", value: 2 },
        bed: { "@type": "BedDetails", numberOfBeds: 1, type: "King size Bed" },
        amenityFeature: roomAmenities.map((name) => ({ "@type": "LocationFeatureSpecification", name })),
        isPartOf: locations
          .filter((l) => l.status === "open")
          .map((l) => ({ "@id": `${SITE_URL}/locations/${l.slug}#hotel` })),
      },
      breadcrumbs([
        { name: "Home", path: "/" },
        { name: "Room Formats", path: "/room-formats" },
        { name: room.name, path: `/room-formats/${room.slug}` },
      ]),
    ],
  };
}

export function pageJsonLd(crumbs: Crumb[]) {
  return { "@context": "https://schema.org", "@graph": [organization(), website(), breadcrumbs(crumbs)] };
}
