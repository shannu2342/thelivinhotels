import type { ReactNode } from "react";
import type { ValueIconName } from "../data/site";

const icons: Record<ValueIconName, ReactNode> = {
  badge: (
    <>
      <path d="M12 2l2.4 2.4 3.4-.5.6 3.3 3 1.6-1.5 3.2 1.5 3.2-3 1.6-.6 3.3-3.4-.5L12 22l-2.4-2.4-3.4.5-.6-3.3-3-1.6L4.1 12 2.6 8.8l3-1.6.6-3.3 3.4.5L12 2z" />
      <path d="M8.5 12l2.3 2.3L15.5 9.5" />
    </>
  ),
  "hand-heart": (
    <>
      <path d="M12 8.2c1.2-2.4 4.6-2.2 5.3.3.5 1.9-1.4 3.6-5.3 6.3C8.1 12.1 6.2 10.4 6.7 8.5c.7-2.5 4.1-2.7 5.3-.3z" />
      <path d="M3 17.5h3.5l3 2h5.5c.8 0 1.5-.7 1.5-1.5M21 15.5l-4.5 2" />
    </>
  ),
  sparkle: (
    <>
      <path d="M12 3l1.9 5.6L19.5 10l-5.6 1.9L12 17.5l-1.9-5.6L4.5 10l5.6-1.4L12 3z" />
      <path d="M18.5 16.5l.7 2.1 2.1.7-2.1.7-.7 2.1-.7-2.1-2.1-.7 2.1-.7.7-2.1z" />
    </>
  ),
  tie: (
    <>
      <circle cx="12" cy="6" r="3.2" />
      <path d="M4.5 21c.6-4 3.5-6.8 7.5-6.8s6.9 2.8 7.5 6.8" />
      <path d="M10.5 14.5L12 17l1.5-2.5" />
    </>
  ),
  pin: (
    <>
      <path d="M12 21.5S5.5 15.4 5.5 10a6.5 6.5 0 0113 0c0 5.4-6.5 11.5-6.5 11.5z" />
      <circle cx="12" cy="10" r="2.4" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7v5.2l3.4 2" />
    </>
  ),
  lamp: (
    <>
      <path d="M8 3h8l2.5 7h-13L8 3z" />
      <path d="M12 10v8M8.5 21h7" />
    </>
  ),
  eye: (
    <>
      <path d="M2.5 12.5S6 6 12 6s9.5 6.5 9.5 6.5S18 19 12 19 2.5 12.5 2.5 12.5z" />
      <circle cx="12" cy="12.5" r="2.5" />
    </>
  ),
  bed: (
    <>
      <path d="M3 14v4M21 14v4M3 14h18M5 14V9a2 2 0 012-2h10a2 2 0 012 2v5" />
      <path d="M7 11h10" />
    </>
  ),
  invoice: (
    <>
      <path d="M7 4h10l3 3v13H4V4h3z" />
      <path d="M14 4v4h4M8 12h8M8 16h5" />
    </>
  ),
  layers: (
    <>
      <path d="M12 3l9 5-9 5-9-5 9-5z" />
      <path d="M3 12l9 5 9-5M3 17l9 5 9-5" />
    </>
  ),
  utensils: (
    <>
      <path d="M8 4v8M8 12v8M6.5 4v5a1.5 1.5 0 003 0V4" />
      <path d="M16 4v16M14 4h4" />
    </>
  ),
  users: (
    <>
      <circle cx="9" cy="8" r="3" />
      <path d="M3 20c.8-3.5 3.2-5.5 6-5.5s5.2 2 6 5.5" />
      <path d="M16 8.5a2.5 2.5 0 010 5M19 20c-.5-2.2-1.8-3.5-3-4" />
    </>
  ),
  building: (
    <>
      <path d="M5 21V5a1 1 0 011-1h12a1 1 0 011 1v16" />
      <path d="M9 8h.01M9 12h.01M9 16h.01M15 8h.01M15 12h.01M15 16h.01M3 21h18" />
    </>
  ),
};

export function ValueIcon({ name, className }: { name: ValueIconName; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {icons[name]}
    </svg>
  );
}
