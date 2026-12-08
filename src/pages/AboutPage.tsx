import { JsonLd } from "../components/JsonLd";
import { Seo } from "../components/Seo";
import { About } from "../components/sections/About";
import { Book } from "../components/sections/Book";
import { Values } from "../components/sections/Values";
import { pageJsonLd } from "../lib/seo";

export function AboutPage() {
  return (
    <>
      <Seo
        title="About Us"
        description="Learn about The Livin Hotels — a boutique hotel brand crafted for the modern business traveller in Hyderabad's corporate epicentres."
        path="/about"
        keywords={["about The Livin Hotels", "boutique hotel brand Hyderabad", "business traveller hotel"]}
      />
      <JsonLd
        data={pageJsonLd([
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ])}
      />
      <main className="flex-grow pt-14 bg-cream">
        <About />
        <Values />
        <Book />
      </main>
    </>
  );
}
