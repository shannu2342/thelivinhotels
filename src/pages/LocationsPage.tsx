import { JsonLd } from "../components/JsonLd";
import { Seo } from "../components/Seo";
import { Book } from "../components/sections/Book";
import { Locations } from "../components/sections/Locations";
import { pageJsonLd } from "../lib/seo";

export function LocationsPage() {
  return (
    <>
      <Seo
        title="Our Locations"
        description="Boutique hotels located inside Hyderabad's major corporate hubs — Jubilee Hills, Hitech City, and Financial District."
        path="/locations"
        keywords={[
          "The Livin hotel locations",
          "Jubilee Hills business hotel",
          "Hitech City hotel",
          "Financial District hotel Hyderabad",
        ]}
      />
      <JsonLd
        data={pageJsonLd([
          { name: "Home", path: "/" },
          { name: "Locations", path: "/locations" },
        ])}
      />
      <main className="flex-grow pt-14 bg-cream">
        <Locations />
        <Book />
      </main>
    </>
  );
}
