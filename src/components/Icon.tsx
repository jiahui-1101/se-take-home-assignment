const PATHS = {
  arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
  board: (
    <>
      <rect x="3.5" y="5" width="17" height="14" rx="2" />
      <path d="M9.2 5v14M14.8 5v14" />
    </>
  ),
  crown: <path d="M4 8l4 4 4-7 4 7 4-4-1.6 10H5.6z" />,
  lock: (
    <>
      <rect x="5" y="11" width="14" height="9" rx="2" />
      <path d="M8 11V8a4 4 0 0 1 8 0v3" />
    </>
  ),
  mute: <path d="M4 9.5v5h3.5l5 4v-13l-5 4zM16.5 9.5l5 5M21.5 9.5l-5 5" />,
  menu: <path d="M5 3v6a2.5 2.5 0 0 0 5 0V3M7.5 3v18M17 21v-7h-3c0-6 1-10 3-11z" />,
  minus: <path d="M5 12h14" />,
  plus: <path d="M12 5v14M5 12h14" />,
  receipt: <path d="M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6" />,
  screen: (
    <>
      <rect x="3.5" y="4.5" width="17" height="11.5" rx="2" />
      <path d="M12 16v4M8.5 20h7" />
    </>
  ),
  signOut: <path d="M14 4H6v16h8M10 12h11M17 8l4 4-4 4" />,
  sound: <path d="M4 9.5v5h3.5l5 4v-13l-5 4zM16 9.2a4 4 0 0 1 0 5.6M18.4 6.6a7.6 7.6 0 0 1 0 10.8" />,
  user: (
    <>
      <circle cx="12" cy="8" r="3.6" />
      <path d="M5 20c.6-4 3.4-6 7-6s6.4 2 7 6" />
    </>
  ),
};

export type IconName = keyof typeof PATHS;

/** A decorative icon. Buttons that show only an icon need their own aria-label. */
export function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {PATHS[name]}
    </svg>
  );
}
