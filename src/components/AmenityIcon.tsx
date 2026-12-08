import type { ReactNode } from "react";

/** Alternate names used in copy, mapped to the icon they share. */
const aliases: Record<string, string> = {
  "Proper Writing Desk": "Work Desk",
  "High-speed Wi-Fi": "Wi-Fi",
  "Complimentary Breakfast": "Free Breakfast",
  "Work-ready Rooms": "Work Desk",
};

const icons: Record<string, ReactNode> = {
  "Air Conditioning": <path d="M12 3v18M5.5 8.5l13 7M5.5 15.5l13-7M3 12h18" />,
  "King-size Bed": (
    <>
      <path d="M3 14v4M21 14v4M3 14h18M5 14V9a2 2 0 012-2h10a2 2 0 012 2v5" />
      <path d="M7 11h10" />
    </>
  ),
  "8-inch Mattress": (
    <>
      <path d="M4 8h16v3H4zM4 13h16v3H4z" />
      <path d="M7 11h10" />
    </>
  ),
  Toiletries: (
    <>
      <path d="M9 4h6l1 3H8l1-3z" />
      <path d="M8 7h8v12a2 2 0 01-2 2h-4a2 2 0 01-2-2V7z" />
      <path d="M10 11h4" />
    </>
  ),
  "Towels & Linen": (
    <>
      <path d="M5 8h14a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2v-8a2 2 0 012-2z" />
      <path d="M5 12h14M8 8v12M16 8v12" />
    </>
  ),
  Cupboards: (
    <>
      <path d="M4 5h16v14H4z" />
      <path d="M12 5v14M8 12h.01M16 12h.01" />
    </>
  ),
  "Hair Dryer": (
    <>
      <path d="M6 10h8a3 3 0 010 6H6a3 3 0 010-6z" />
      <path d="M14 13h4l2 2-2 2h-4" />
      <path d="M8 13v-1.5a1.5 1.5 0 013 0V13" />
    </>
  ),
  "Daily Housekeeping": (
    <>
      <path d="M9 5l-2 14h10l-2-14" />
      <path d="M7 19h10M10 5h4" />
      <path d="M12 9v6" />
    </>
  ),
  "Mini Fridge": (
    <>
      <path d="M6 4h12a2 2 0 012 2v12a2 2 0 01-2 2H6a2 2 0 01-2-2V6a2 2 0 012-2z" />
      <path d="M8 4v16M8 10h8" />
      <path d="M10 7h.01" />
    </>
  ),
  "Work Desk": (
    <>
      <path d="M4 16h16M6 16V9h12v7" />
      <path d="M9 9V6h6v3M12 12v4" />
    </>
  ),
  "Power Back-up": (
    <>
      <path d="M7 8h10a2 2 0 012 2v8a2 2 0 01-2 2H7a2 2 0 01-2-2v-8a2 2 0 012-2z" />
      <path d="M11 10l3 4h-2l1 4-3-4h2l-1-4z" />
    </>
  ),
  Television: (
    <>
      <path d="M4 7h16a1 1 0 011 1v8a1 1 0 01-1 1H4a1 1 0 01-1-1V8a1 1 0 011-1z" />
      <path d="M10 20h4" />
    </>
  ),
  "Wi-Fi": (
    <>
      <path d="M5 12.5a11 11 0 0114 0" />
      <path d="M8.5 15.5a6.5 6.5 0 017 0" />
      <path d="M12 18.5h.01" />
    </>
  ),
  "Iron Board": (
    <>
      <path d="M8 6l8 12H8l8-12z" />
      <path d="M10 14h4" />
    </>
  ),
  "Tea Kettle": (
    <>
      <path d="M6 10h9a3 3 0 010 6H6a3 3 0 010-6z" />
      <path d="M15 12h2a2 2 0 010 4h-2" />
      <path d="M9 7V5M11 6V4" />
    </>
  ),
  Cutlery: (
    <>
      <path d="M8 4v8M8 12v8M6.5 4v5a1.5 1.5 0 003 0V4" />
      <path d="M16 4v16M14 4h4" />
    </>
  ),
  "No Smoking Rooms": (
    <>
      <path d="M4 12h8l2-2 2 2h4" />
      <path d="M4 20l16-16" />
    </>
  ),
  "Free Breakfast": (
    <>
      <path d="M4 14h16M6 14v2a2 2 0 002 2h8a2 2 0 002-2v-2" />
      <path d="M8 10h8l-1-3H9l-1 3z" />
      <path d="M12 6V4" />
    </>
  ),
  "Complimentary Snacks": (
    <>
      <path d="M8 8c0-2.2 1.8-4 4-4s4 1.8 4 4-1.8 4-4 4-4-1.8-4-4z" />
      <path d="M8.5 10.5c.8 1.2 2 2 3.5 2.2" />
      <path d="M6 18h12" />
    </>
  ),
};

export function AmenityIcon({ amenity, className }: { amenity: string; className?: string }) {
  const key = aliases[amenity] ?? amenity;
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {icons[key]}
    </svg>
  );
}
