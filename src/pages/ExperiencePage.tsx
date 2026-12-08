import { AmenityGrid } from "../components/AmenityGrid";
import { JsonLd } from "../components/JsonLd";
import { Reveal } from "../components/Reveal";
import { Seo } from "../components/Seo";
import { Book } from "../components/sections/Book";
import { Experience } from "../components/sections/Experience";
import { Values } from "../components/sections/Values";
import { roomAmenities } from "../data/site";
import { pageJsonLd } from "../lib/seo";

export function ExperiencePage() {
  return (
    <>
      <Seo
        title="The Experience"
        description="What comes with your stay at The Livin. Complimentary breakfast, daily housekeeping, proper desks, high-speed Wi-Fi, and personalized service."
        path="/the-experience"
        keywords={[
          "hotel amenities Hyderabad",
          "complimentary breakfast hotel",
          "work-ready hotel room",
          "business hotel experience",
        ]}
      />
      <JsonLd
        data={pageJsonLd([
          { name: "Home", path: "/" },
          { name: "The Experience", path: "/the-experience" },
        ])}
      />
      <main className="flex-grow pt-14 bg-cream">
        <Experience />
        <section className="bg-taupe-light py-16">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <Reveal className="max-w-2xl">
              <p className="eyebrow text-gold">Every detail accounted for</p>
              <h2 className="mt-5 font-display text-4xl font-medium leading-tight text-forest sm:text-5xl">
                Thoughtful Amenities
              </h2>
              <p className="mt-6 text-base leading-relaxed text-forest/75">
                We design our rooms and services specifically around the pacing of business stays and extended postings.
              </p>
            </Reveal>
            <Reveal className="mt-10">
              <AmenityGrid amenities={roomAmenities} />
            </Reveal>
          </div>
        </section>
        <Values />
        <Book />
      </main>
    </>
  );
}
