type IconProps = { size?: number };

const base = (size: number) => ({
  width: size,
  height: size,
  viewBox: "0 0 48 48",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2.2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
});

export function IconRice({ size = 30 }: IconProps) {
  return (
    <svg {...base(size)} aria-hidden="true">
      <ellipse cx="24" cy="30" rx="17" ry="7" />
      <path d="M9 30c0-8 6-19 15-19s15 11 15 19" />
      <path d="M17 25c1-4 4-8 7-9M24 27c1-5 3-9 6-11" />
    </svg>
  );
}

export function IconMortar({ size = 30 }: IconProps) {
  return (
    <svg {...base(size)} aria-hidden="true">
      <path d="M11 22h26l-3 14a4 4 0 0 1-4 3H18a4 4 0 0 1-4-3l-3-14Z" />
      <path d="M16 22c0-7 4-13 8-13s8 6 8 13" />
      <path d="M24 6v3" />
    </svg>
  );
}

export function IconKnead({ size = 30 }: IconProps) {
  return (
    <svg {...base(size)} aria-hidden="true">
      <circle cx="24" cy="26" r="11" />
      <path d="M13 17c3-5 8-7 11-7M35 17c-3-5-8-7-11-7" />
      <path d="M17 26h14M20 31h8" />
    </svg>
  );
}

export function IconStrand({ size = 30 }: IconProps) {
  return (
    <svg {...base(size)} aria-hidden="true">
      <path d="M8 14c4 3 4 7 0 10s-4 7 0 10" />
      <path d="M18 14c4 3 4 7 0 10s-4 7 0 10" />
      <path d="M28 14c4 3 4 7 0 10s-4 7 0 10" />
      <path d="M38 14c4 3 4 7 0 10s-4 7 0 10" />
    </svg>
  );
}

export function IconBoil({ size = 30 }: IconProps) {
  return (
    <svg {...base(size)} aria-hidden="true">
      <path d="M10 24h28l-2.5 12.5a4 4 0 0 1-4 3.5h-15a4 4 0 0 1-4-3.5L10 24Z" />
      <path d="M10 24a3 3 0 0 1 0-6h28a3 3 0 0 1 0 6" />
      <path d="M18 8c-2 2-2 4 0 6M25 8c-2 2-2 4 0 6M32 8c-2 2-2 4 0 6" />
    </svg>
  );
}

export function IconBasket({ size = 30 }: IconProps) {
  return (
    <svg {...base(size)} aria-hidden="true">
      <path d="M9 20h30l-3 16a4 4 0 0 1-4 3H16a4 4 0 0 1-4-3L9 20Z" />
      <path d="M9 20a15 15 0 0 1 30 0" />
      <path d="M14 20v-2M24 20v-4M34 20v-2" />
    </svg>
  );
}

export function IconSunrise({ size = 26 }: IconProps) {
  return (
    <svg {...base(size)} aria-hidden="true">
      <path d="M12 28a12 12 0 0 1 24 0" />
      <path d="M6 28h36M24 4v6M9 13l4 4M39 13l-4 4" />
    </svg>
  );
}

export function IconLeaf({ size = 26 }: IconProps) {
  return (
    <svg {...base(size)} aria-hidden="true">
      <path d="M12 36C10 20 20 8 38 8c2 18-10 28-26 28Z" />
      <path d="M14 34C22 24 28 18 36 10" />
    </svg>
  );
}

export function IconWheat({ size = 26 }: IconProps) {
  return (
    <svg {...base(size)} aria-hidden="true">
      <path d="M24 6v36" />
      <path d="M24 12l-6-4M24 12l6-4M24 20l-6-4M24 20l6-4M24 28l-6-4M24 28l6-4M24 36l-6-4M24 36l6-4" />
    </svg>
  );
}

export function IconHat({ size = 26 }: IconProps) {
  return (
    <svg {...base(size)} aria-hidden="true">
      <path d="M6 32c6-14 30-14 36 0Z" />
      <ellipse cx="24" cy="32" rx="19" ry="3.2" />
      <circle cx="24" cy="19" r="1.6" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function IconHeirloom({ size = 26 }: IconProps) {
  return (
    <svg {...base(size)} aria-hidden="true">
      <path d="M24 6c6 5 14 6 14 14 0 10-8 18-14 22-6-4-14-12-14-22 0-8 8-9 14-14Z" />
      <path d="M24 16v14M19 21h10" />
    </svg>
  );
}

export function IconUser({ size = 16 }: IconProps) {
  return (
    <svg {...base(size)} strokeWidth={2.6} aria-hidden="true">
      <circle cx="24" cy="16" r="8" />
      <path d="M8 40c2-10 9-15 16-15s14 5 16 15" />
    </svg>
  );
}

export function IconPhone({ size = 16 }: IconProps) {
  return (
    <svg {...base(size)} strokeWidth={2.6} aria-hidden="true">
      <path d="M11 8c-2 2-3 5-1 10 3 8 12 17 20 20 5 2 8 1 10-1l2-3c1-2 0-3-1-4l-6-4c-1-1-2-1-3 0l-2 2c-4-2-8-6-10-10l2-2c1-1 1-2 0-3l-4-6c-1-1-2-2-4-1l-3 2Z" />
    </svg>
  );
}

export function IconCalendar({ size = 16 }: IconProps) {
  return (
    <svg {...base(size)} strokeWidth={2.6} aria-hidden="true">
      <rect x="7" y="10" width="34" height="30" rx="2" />
      <path d="M7 18h34M15 6v8M33 6v8" />
    </svg>
  );
}

export function IconClock({ size = 16 }: IconProps) {
  return (
    <svg {...base(size)} strokeWidth={2.6} aria-hidden="true">
      <circle cx="24" cy="24" r="17" />
      <path d="M24 14v10l8 5" />
    </svg>
  );
}

export function IconUsers({ size = 16 }: IconProps) {
  return (
    <svg {...base(size)} strokeWidth={2.6} aria-hidden="true">
      <circle cx="17" cy="16" r="6" />
      <circle cx="33" cy="18" r="5" />
      <path d="M6 39c1-8 6-12 11-12s10 4 11 12" />
      <path d="M27 30c5 0 9 4 10 9" />
    </svg>
  );
}

export function IconNote({ size = 16 }: IconProps) {
  return (
    <svg {...base(size)} strokeWidth={2.6} aria-hidden="true">
      <path d="M12 6h18l8 8v28H12Z" />
      <path d="M30 6v8h8" />
      <path d="M17 24h14M17 31h14" />
    </svg>
  );
}

export function IconGlobe({ size = 16 }: IconProps) {
  return (
    <svg {...base(size)} strokeWidth={2} aria-hidden="true">
      <circle cx="24" cy="24" r="18" />
      <ellipse cx="24" cy="24" rx="7.5" ry="18" />
      <path d="M6 24h36M8.5 15h31M8.5 33h31" />
    </svg>
  );
}

export function IconChevronDown({ size = 12 }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={3}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 8l7 8 7-8" />
    </svg>
  );
}

export function IconCheck({ size = 12 }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={3}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M4 12l6 6L20 6" />
    </svg>
  );
}

export function IconPin({ size = 16 }: IconProps) {
  return (
    <svg {...base(size)} strokeWidth={2.6} aria-hidden="true">
      <path d="M24 44s14-13 14-24a14 14 0 0 0-28 0c0 11 14 24 14 24Z" />
      <circle cx="24" cy="20" r="5" />
    </svg>
  );
}

export function IconStar({ size = 14 }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 2.5l2.9 6.2 6.7.7-5 4.7 1.4 6.6L12 17.6 6 20.7l1.4-6.6-5-4.7 6.7-.7L12 2.5Z" />
    </svg>
  );
}

export function IconPlay({ size = 18 }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M8 5.5v13l11-6.5-11-6.5Z" />
    </svg>
  );
}

export function IconCyclo({ width = 130, height = 70 }) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 130 70"
      fill="none"
      stroke="#7a5a36"
      strokeWidth="2"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <circle cx="30" cy="52" r="12" />
      <circle cx="98" cy="52" r="12" />
      <path d="M30 52h30l14-24h24" />
      <path d="M60 52l14-24" />
      <path d="M18 30h20a10 10 0 0 1 10 10v6" />
      <path d="M18 30v-8h10" />
      <path d="M98 40l10-14" />
    </svg>
  );
}

export function IconMenu({ size = 24 }: IconProps) {
  return (
    <svg {...base(size)} aria-hidden="true">
      <path d="M6 14h36M6 24h36M6 34h36" />
    </svg>
  );
}

export function IconClose({ size = 24 }: IconProps) {
  return (
    <svg {...base(size)} aria-hidden="true">
      <path d="M12 12l24 24M36 12l-24 24" />
    </svg>
  );
}

export function IconBaskets({ width = 90, height = 90 }) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 90 90"
      fill="none"
      stroke="#7a5a36"
      strokeWidth="2"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path d="M45 6v78" />
      <path d="M45 20c-14-4-24 2-24 12s10 14 24 10" />
      <path d="M45 50c14-4 24 2 24 12s-10 14-24 10" />
      <ellipse cx="21" cy="34" rx="9" ry="5" />
      <ellipse cx="69" cy="64" rx="9" ry="5" />
    </svg>
  );
}
