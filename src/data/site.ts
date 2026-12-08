export const contact = {
  phoneCorporate: "+91-8125-666-240",
  phoneReservations: ["+91-8125-666-241", "+91-8125-666-242", "+91-8125-666-243"],
  email: "reservations@thelivinhotels.com",
  website: "www.thelivinhotels.com",
  address: "Plot No.769/A, CBI Colony, Road No.44, Jubilee Hills, Hyderabad - 500033",
  company: "Milieu Hospitality Private Limited",
};

/** Turns "+91-8125-666-241" into "tel:+918125666241". */
export function telHref(phone: string) {
  return `tel:${phone.replace(/-/g, "")}`;
}

export type Location = {
  slug: string;
  name: string;
  area: string;
  status: "open" | "coming-soon";
  description: string;
  image?: string;
};

export const locations: Location[] = [
  {
    slug: "road-no-44-jubilee-hills-hyderabad",
    name: "The Livin Jubilee",
    area: "Road No.44, Jubilee Hills, Hyderabad",
    status: "open",
    description:
      "Our flagship address on the CBI Colony stretch of Road No.44 — a calm, leafy pocket minutes from the Jubilee Hills commercial strip, Banjara Hills, and the city's finest dining.",
    image: "/images/facade-sunset.jpg",
  },
  {
    slug: "hi-tech-city-madhapur-hyderabad",
    name: "The Livin Hitech City",
    area: "Hitech City, Hyderabad",
    status: "open",
    description:
      "In the middle of Hyderabad's technology corridor, with Mindspace, HICC, and the Madhapur business district all within easy reach — built for the working week.",
    image: "/images/room-studio-1.jpg",
  },
  {
    slug: "gachibowli-financial-district-hyderabad",
    name: "The Livin Financial District",
    area: "Financial District, Hyderabad",
    status: "coming-soon",
    description:
      "The next chapter of The Livin — steps from Gachibowli and the Financial District's global campuses. A natural home for professionals on extended postings.",
  },
];

export type Room = {
  id: string;
  slug: string;
  name: string;
  size: string;
  tags: string[];
  description: string;
  perfectFor: string;
  image: string;
  images: string[];
};

export const rooms: Room[] = [
  {
    id: "executive",
    slug: "executive-rooms",
    name: "Executive Rooms",
    size: "375 sq.ft.",
    tags: ["Senior Executives", "Longer Stays", "Premium Comfort"],
    description:
      "Designed for those who appreciate elevated comfort. Our Executive rooms offer additional space and enhanced amenities while maintaining the clean, contemporary aesthetic The Livin is known for.",
    perfectFor: "Senior executives, longer stays, and guests seeking premium comfort.",
    image: "/images/room-executive-1.jpg",
    images: ["/images/room-executive-1.jpg", "/images/room-executive-2.jpg", "/images/room-executive-3.jpg"],
  },
  {
    id: "studio",
    slug: "studio-rooms",
    name: "Studio Rooms",
    size: "275 sq.ft.",
    tags: ["Business Stays", "Corporate Bookings", "Solo Travellers"],
    description:
      "Our Studio rooms are crafted for efficiency and comfort. Each space features minimalist furnishings, calming tones, and everything you need for productive stays.",
    perfectFor: "Extended business stays, corporate bookings, and solo travellers.",
    image: "/images/room-studio-1.jpg",
    images: ["/images/room-studio-1.jpg", "/images/room-studio-2.jpg", "/images/room-studio-3.jpg"],
  },
];

export const roomAmenities = [
  "Air Conditioning",
  "King-size Bed",
  "8-inch Mattress",
  "Toiletries",
  "Towels & Linen",
  "Cupboards",
  "Hair Dryer",
  "Daily Housekeeping",
  "Mini Fridge",
  "Work Desk",
  "Power Back-up",
  "Television",
  "Wi-Fi",
  "Iron Board",
  "Tea Kettle",
  "Cutlery",
  "No Smoking Rooms",
  "Free Breakfast",
  "Complimentary Snacks",
];

export type ValueIconName =
  | "badge"
  | "hand-heart"
  | "sparkle"
  | "tie"
  | "pin"
  | "clock"
  | "lamp"
  | "eye"
  | "bed"
  | "invoice"
  | "layers"
  | "utensils"
  | "users"
  | "building";

export const values: { title: string; description: string; icon: ValueIconName }[] = [
  { title: "Quality", description: "Pristine accommodations that exceed guest expectations.", icon: "badge" },
  {
    title: "Value",
    description: "Competitive rates without compromising the guest experience.",
    icon: "hand-heart",
  },
  { title: "Convenience", description: "Strategic locations with thoughtful amenities.", icon: "sparkle" },
  { title: "Professionalism", description: "Highest standards in all guest and partner interactions.", icon: "tie" },
  {
    title: "Premium Location",
    description: "Seamless access to the city's major business hubs and lifestyle destinations.",
    icon: "pin",
  },
  { title: "24/7 Available Staff", description: "Round-the-clock service delivered by a dedicated team.", icon: "clock" },
  { title: "Design Aesthetics", description: "Calming tones designed for both focus and relaxation.", icon: "lamp" },
];

export const faqs = [
  {
    question: "What is the difference between an Executive Room and a Studio Room?",
    answer:
      "The main difference is space. Executive Rooms are 375 sq.ft. with additional space and enhanced amenities — a good fit for senior executives and longer stays. Studio Rooms are 275 sq.ft., crafted for efficiency, and ideal for solo travellers and extended business stays. Both come with a king-size bed, work desk, Wi-Fi, daily housekeeping, and free breakfast.",
  },
  {
    question: "Is breakfast included with every booking?",
    answer:
      "Yes. Complimentary breakfast is included with every room, every day of your stay — along with complimentary snacks, whichever room format you choose.",
  },
  {
    question: "Where are The Livin hotels located?",
    answer:
      "We operate in Hyderabad's corporate epicentres — Jubilee Hills (Road No.44, CBI Colony) and Hitech City, with a Financial District property coming soon.",
  },
  {
    question: "Can I partner with The Livin for corporate travel?",
    answer:
      "Absolutely. We work with leading corporate partners for seamless team accommodation and business bookings, including direct booking through corporate HR. Write to reservations@thelivinhotels.com or call our corporate office on +91-8125-666-240.",
  },
  {
    question: "How do I book a room?",
    answer:
      "Book directly by calling +91-8125-666-241 / 242 / 243 or emailing reservations@thelivinhotels.com. The Livin is also available on MakeMyTrip, Goibibo, Agoda, Cleartrip, and Expedia.",
  },
  {
    question: "Do the rooms support working from the hotel?",
    answer:
      "Every room includes a proper work desk, high-speed Wi-Fi, power back-up, and a tea kettle — designed so a full working day from your room is genuinely comfortable.",
  },
];

export const footerLinks = [
  { label: "About", href: "/about" },
  { label: "Locations", href: "/locations" },
  { label: "Rooms", href: "/room-formats" },
  { label: "Experience", href: "/the-experience" },
  { label: "Contact", href: "/contact" },
];

export type NavItem = { label: string; href?: string; children?: { label: string; href: string }[] };

export const navItems: NavItem[] = [
  {
    label: "Locations",
    children: [
      { label: "Jubilee Hills", href: "/locations/road-no-44-jubilee-hills-hyderabad" },
      { label: "Hitech City", href: "/locations/hi-tech-city-madhapur-hyderabad" },
      { label: "Financial District", href: "/locations/gachibowli-financial-district-hyderabad" },
    ],
  },
  { label: "Rooms", href: "/room-formats" },
  {
    label: "For Corporates",
    children: [
      { label: "Corporate Bookings", href: "/enquiries/corporate-bookings" },
      { label: "Group Bookings", href: "/enquiries/group-bookings" },
    ],
  },
  { label: "The Experience", href: "/the-experience" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const corporateBookings = {
  title: "Extended Stay Hotels for Corporate Teams",
  subtitle:
    "Rooms with workspaces, daily housekeeping, and professional hospitality in Hyderabad's key business corridors.",
  overview:
    "The Livin Hotels provides customized accommodation programs for corporate clients, project teams, and relocating professionals. With properties in Jubilee Hills, Hitech City, and Gachibowli/Financial District, we keep your teams close to where they need to be, whilst providing a tranquil space to recharge.",
  features: [
    {
      // Spelling kept exactly as on the live site.
      title: "Seamless Corporate Bilings",
      description:
        "Direct company invoicing, transparent reporting, and streamlined checkout processes for your employees.",
    },
    {
      title: "Preferred Rates & Contracts",
      description: "Annual volume-based contracts with fixed rates to protect your travel budget year-round.",
    },
    {
      title: "Work-ready Spaces",
      description:
        "Proper writing desks, high-speed Wi-Fi, power back-up, and calm environments in every room format.",
    },
  ],
};

export const groupBookings = {
  title: "Group Stays & Extended Delegations",
  subtitle: "Comfortable, consistent accommodations for events, projects, and corporate retreats.",
  overview:
    "Coordinating a delegation, project team, or corporate retreat can be complex. At The Livin, we make it effortless. From room allocations to customized meal schedules, our dedicated guest relations team coordinates every detail of your group stay.",
  benefits: [
    {
      title: "Block Allocations",
      description: "Secure multiple adjacent rooms of the same category for team cohesion.",
    },
    {
      title: "Customized Catering",
      description: "In-house dining and complimentary buffet breakfast tailored to your team's schedule.",
    },
    {
      title: "Central Coordination",
      description: "One dedicated account manager to handle all room listings, extensions, and logistics.",
    },
  ],
};

export const termsOfService = {
  title: "Terms of Service",
  lastUpdated: "July 9, 2026",
  sections: [
    {
      title: "1. Agreement to Terms",
      content:
        "By accessing and booking accommodations through thelivinhotels.com or our reservations desk, you agree to comply with and be bound by these Terms of Service and our associated Privacy Policy.",
    },
    {
      title: "2. Booking and Cancellation Policy",
      content:
        "Reservations must be guaranteed with a valid payment method. Standard cancellation policy requires at least 48 hours notice prior to scheduled check-in time for a full refund, unless specified otherwise in your rate plan or corporate contract.",
    },
    {
      title: "3. Check-in and Check-out",
      content:
        "Standard check-in time is 2:00 PM and check-out time is 12:00 noon. Early check-in or late check-out is subject to availability and may incur additional charges unless authorized in advance.",
    },
    {
      title: "4. Guest Responsibility",
      content:
        "Guests are expected to maintain the room and its amenities in good order. Any damage to the property beyond normal wear and tear will be charged to the registered guest or their corporate sponsor.",
    },
    {
      title: "5. Limitation of Liability",
      content:
        "The Livin Hotels (operated by Milieu Hospitality Private Limited) is not liable for loss of personal valuables not stored in provided safes, or for any indirect, incidental, or consequential damages arising from your stay.",
    },
  ],
};

export function getLocationBySlug(slug: string) {
  return locations.find((l) => l.slug === slug);
}

export function getRoomBySlug(slug: string) {
  return rooms.find((r) => r.slug.toLowerCase() === slug.toLowerCase());
}
