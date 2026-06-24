import type { ReactNode } from "react";

/** Shared 24x24 stroked icon wrapper (matches the design's `icon()` helper). */
function Icon({ children }: { children: ReactNode }) {
  return (
    <svg
      width={28}
      height={28}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {children}
    </svg>
  );
}

export const WeddingIcon = () => (
  <Icon>
    <path d="M4 7a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7z" />
    <path d="M16 10l5-3v10l-5-3" />
  </Icon>
);

export const EventsIcon = () => (
  <Icon>
    <path d="M5 6h14a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1z" />
    <path d="M4 10h16M8 4v3M16 4v3" />
  </Icon>
);

export const BrandIcon = () => (
  <Icon>
    <path d="M3 8l9-5 9 5v8l-9 5-9-5V8z" />
    <path d="M3 8l9 5 9-5M12 13v8" />
  </Icon>
);

export const MusicIcon = () => (
  <Icon>
    <path d="M9 18V5l10-2v13" />
    <circle cx={7} cy={18} r={2.4} />
    <circle cx={17} cy={16} r={2.4} />
  </Icon>
);

export const ReelsIcon = () => (
  <Icon>
    <path d="M7 3h10a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3z" />
    <path d="M10 9l5 3-5 3V9z" />
  </Icon>
);

export const PhotographyIcon = () => (
  <Icon>
    <path d="M3 8a2 2 0 0 1 2-2h2l1.5-2h7L17 6h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8z" />
    <circle cx={12} cy={13} r={3.4} />
  </Icon>
);
