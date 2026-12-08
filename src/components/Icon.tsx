import type { ReactNode } from "react";

const icons = {
  phone: <path d="M6.5 4h3l1.5 4.5-2 1.5a11 11 0 005 5l1.5-2L19 14.5V18a2 2 0 01-2 2A14 14 0 014 6.5 4 2 0 016.5 4z" />,
  email: (
    <>
      <path d="M4 7h16a1 1 0 011 1v9a1 1 0 01-1 1H4a1 1 0 01-1-1V8a1 1 0 011-1z" />
      <path d="M4 8l8 5.5L20 8" />
    </>
  ),
  "map-pin": (
    <>
      <path d="M12 21.5S5.5 15.4 5.5 10a6.5 6.5 0 0113 0c0 5.4-6.5 11.5-6.5 11.5z" />
      <circle cx="12" cy="10" r="2.4" />
    </>
  ),
  building: (
    <>
      <path d="M5 21V5a1 1 0 011-1h12a1 1 0 011 1v16" />
      <path d="M9 8h.01M9 12h.01M9 16h.01M15 8h.01M15 12h.01M15 16h.01M3 21h18" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7v5.2l3.4 2" />
    </>
  ),
  plus: <path d="M12 5v14M5 12h14" />,
  "arrow-right": <path d="M5 12h14M13 6l6 6-6 6" />,
  check: <path d="M5 12l4.5 4.5L19 7" />,
} satisfies Record<string, ReactNode>;

export type IconName = keyof typeof icons;

export function Icon({ name, className }: { name: IconName; className?: string }) {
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
