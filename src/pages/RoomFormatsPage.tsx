import { JsonLd } from "../components/JsonLd";
import { Seo } from "../components/Seo";
import { Book } from "../components/sections/Book";
import { Rooms } from "../components/sections/Rooms";
import { pageJsonLd } from "../lib/seo";

export function RoomFormatsPage() {
  return (
    <>
      <Seo
        title="Rooms & Suites"
        description="Explore our Studio and Executive Rooms with premium beds, workspaces, and zero-compromise hospitality at The Livin Hotels, Hyderabad."
        path="/room-formats"
        keywords={[
          "executive room Hyderabad",
          "studio room business hotel",
          "king size bed hotel room",
          "work desk hotel room",
        ]}
      />
      <JsonLd
        data={pageJsonLd([
          { name: "Home", path: "/" },
          { name: "Room Formats", path: "/room-formats" },
        ])}
      />
      <main className="flex-grow pt-14 bg-cream">
        <Rooms />
        <Book />
      </main>
    </>
  );
}
