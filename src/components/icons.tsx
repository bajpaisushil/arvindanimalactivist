type IconProps = { className?: string };

const base = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2.25,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
} as const;

/** The yellow ear tag that dairy cows wear, used as the mark of this site. */
export function EarTag({ className }: IconProps) {
  return (
    <svg viewBox="0 0 64 80" fill="currentColor" aria-hidden className={className}>
      <path
        fillRule="evenodd"
        d="M14 78h36a10 10 0 0 0 10-10V42c0-6-4-9-9-10-5-1-7-4-7-9v-9a12 12 0 0 0-24 0v9c0 5-2 8-7 9-5 1-9 4-9 10v26a10 10 0 0 0 10 10ZM32 9.5a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9ZM28.900 41h6.200L45.500 71h-6.700l-1.900-6H27l-1.900 6h-6.600ZM32 48.500l-3.200 10.700h6.400Z"
      />
    </svg>
  );
}

/** Top half of a large ear tag. Sits on a rounded box. */
export function TagNeck({ className }: IconProps) {
  return (
    <svg viewBox="0 -5 240 101" fill="currentColor" aria-hidden className={className}>
      <path
        fillRule="evenodd"
        d="M0 96c34 0 62-8 72-30 4-9 4-18 4-26a44 44 0 0 1 88 0c0 8 0 17 4 26 10 22 38 30 72 30ZM120 26a14 14 0 1 1 0 28 14 14 0 0 1 0-28Z"
      />
    </svg>
  );
}

export function PlayIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
      <path d="M7 4.6c0-1.2 1.3-2 2.4-1.4l11 7.4c1 .6 1 2.1 0 2.8l-11 7.4c-1.1.7-2.4-.1-2.4-1.4Z" />
    </svg>
  );
}

export function SearchIcon({ className }: IconProps) {
  return (
    <svg {...base} className={className}>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-4-4" />
    </svg>
  );
}

export function ArrowIcon({ className }: IconProps) {
  return (
    <svg {...base} className={className}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export function CopyIcon({ className }: IconProps) {
  return (
    <svg {...base} className={className}>
      <rect x="9" y="9" width="11" height="11" rx="2.5" />
      <path d="M5 15H4.5A1.5 1.5 0 0 1 3 13.5v-9A1.5 1.5 0 0 1 4.5 3h9A1.5 1.5 0 0 1 15 4.5V5" />
    </svg>
  );
}

export function CheckIcon({ className }: IconProps) {
  return (
    <svg {...base} className={className}>
      <path d="m5 12.5 4.5 4.5L19 7.5" />
    </svg>
  );
}

export function CloseIcon({ className }: IconProps) {
  return (
    <svg {...base} className={className}>
      <path d="M6 6l12 12M18 6 6 18" />
    </svg>
  );
}

export function MenuIcon({ className }: IconProps) {
  return (
    <svg {...base} className={className}>
      <path d="M4 8h16M4 16h16" />
    </svg>
  );
}

export function WhatsAppIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
      <path d="M12 2a9.9 9.9 0 0 0-8.5 15L2 22l5.2-1.4A9.9 9.9 0 1 0 12 2Zm0 1.8a8.1 8.1 0 1 1-4.3 15l-.4-.2-2.6.7.7-2.5-.2-.4A8.1 8.1 0 0 1 12 3.800ZM8.500 7.300c-.2 0-.5.100-.7.300-.3.300-1 .9-1 2.300s1 2.700 1.200 2.900c.1.200 2 3.100 4.900 4.300 2.400 1 2.900.8 3.400.7.500 0 1.700-.7 1.900-1.300.2-.7.2-1.200.2-1.300l-.6-.3-1.900-.9c-.3-.1-.5-.1-.7.100l-.8 1.100c-.2.200-.300.200-.6.100-.3-.200-1.200-.500-2.300-1.400-.8-.8-1.400-1.700-1.600-2-.1-.3 0-.4.100-.6l.5-.5.3-.500v-.5l-.9-2.100c-.2-.5-.4-.5-.6-.5Z" />
    </svg>
  );
}
