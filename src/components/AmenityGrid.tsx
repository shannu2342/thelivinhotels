import { AmenityIcon } from "./AmenityIcon";

export function AmenityGrid({ amenities, className = "" }: { amenities: string[]; className?: string }) {
  return (
    <ul className={`grid grid-cols-2 gap-x-6 gap-y-1 sm:grid-cols-3 md:grid-cols-4 text-sm text-forest/80 ${className}`}>
      {amenities.map((amenity) => (
        <li key={amenity} className="flex items-center gap-2 whitespace-nowrap">
          <AmenityIcon amenity={amenity} className="h-3.5 w-3.5 shrink-0 text-gold" />
          {amenity}
        </li>
      ))}
    </ul>
  );
}
