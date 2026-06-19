// ---------------------------------------------------------------------------
// components/Icons.js
// Tiny stroke icons used on control buttons and toggles. All inherit
// currentColor and size via the `size` prop (default 22).
// ---------------------------------------------------------------------------

function Svg({ size = 22, children, label }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      role={label ? "img" : "presentation"}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      {children}
    </svg>
  );
}

export const PlayIcon = (p) => (
  <Svg {...p}>
    <polygon points="6 4 20 12 6 20 6 4" fill="currentColor" stroke="none" />
  </Svg>
);

export const PauseIcon = (p) => (
  <Svg {...p}>
    <rect x="6" y="5" width="4" height="14" rx="1" fill="currentColor" stroke="none" />
    <rect x="14" y="5" width="4" height="14" rx="1" fill="currentColor" stroke="none" />
  </Svg>
);

export const NextIcon = (p) => (
  <Svg {...p}>
    <polygon points="5 4 15 12 5 20 5 4" fill="currentColor" stroke="none" />
    <line x1="19" y1="5" x2="19" y2="19" />
  </Svg>
);

export const PrevIcon = (p) => (
  <Svg {...p}>
    <polygon points="19 4 9 12 19 20 19 4" fill="currentColor" stroke="none" />
    <line x1="5" y1="5" x2="5" y2="19" />
  </Svg>
);

export const RestartIcon = (p) => (
  <Svg {...p}>
    <polyline points="3 4 3 10 9 10" />
    <path d="M3.5 15a9 9 0 1 0 2.6-9.4L3 10" />
  </Svg>
);

export const CheckIcon = (p) => (
  <Svg {...p}>
    <polyline points="20 6 9 17 4 12" />
  </Svg>
);

export const SunIcon = (p) => (
  <Svg {...p}>
    <circle cx="12" cy="12" r="4" />
    <line x1="12" y1="2" x2="12" y2="5" />
    <line x1="12" y1="19" x2="12" y2="22" />
    <line x1="2" y1="12" x2="5" y2="12" />
    <line x1="19" y1="12" x2="22" y2="12" />
    <line x1="4.9" y1="4.9" x2="7" y2="7" />
    <line x1="17" y1="17" x2="19.1" y2="19.1" />
    <line x1="4.9" y1="19.1" x2="7" y2="17" />
    <line x1="17" y1="7" x2="19.1" y2="4.9" />
  </Svg>
);

export const MoonIcon = (p) => (
  <Svg {...p}>
    <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
  </Svg>
);

export const SoundOnIcon = (p) => (
  <Svg {...p}>
    <polygon points="4 9 8 9 13 5 13 19 8 15 4 15 4 9" fill="currentColor" stroke="none" />
    <path d="M16 9a4 4 0 0 1 0 6" />
    <path d="M18.5 7a7 7 0 0 1 0 10" />
  </Svg>
);

export const SoundOffIcon = (p) => (
  <Svg {...p}>
    <polygon points="4 9 8 9 13 5 13 19 8 15 4 15 4 9" fill="currentColor" stroke="none" />
    <line x1="22" y1="9" x2="16" y2="15" />
    <line x1="16" y1="9" x2="22" y2="15" />
  </Svg>
);

export const VoiceIcon = (p) => (
  <Svg {...p}>
    <rect x="9" y="3" width="6" height="11" rx="3" />
    <path d="M5 11a7 7 0 0 0 14 0" />
    <line x1="12" y1="18" x2="12" y2="21" />
  </Svg>
);

export const VoiceOffIcon = (p) => (
  <Svg {...p}>
    <path d="M9 9v-1a3 3 0 0 1 6 0v4" />
    <path d="M5 11a7 7 0 0 0 10.3 6.2" />
    <line x1="12" y1="18" x2="12" y2="21" />
    <line x1="3" y1="3" x2="21" y2="21" />
  </Svg>
);

export const FlameIcon = (p) => (
  <Svg {...p}>
    <path d="M12 2c1 3 4 4.5 4 8a4 4 0 0 1-8 0c0-1.2.4-2 1-3 .2 1 .8 1.6 1.5 1.8C10 7 11 4.5 12 2z" />
    <path d="M7.5 14a5 5 0 0 0 9 0" />
  </Svg>
);

export const CalendarIcon = (p) => (
  <Svg {...p}>
    <rect x="3" y="5" width="18" height="16" rx="2" />
    <line x1="3" y1="9" x2="21" y2="9" />
    <line x1="8" y1="3" x2="8" y2="6" />
    <line x1="16" y1="3" x2="16" y2="6" />
  </Svg>
);

export const ChartIcon = (p) => (
  <Svg {...p}>
    <line x1="5" y1="20" x2="5" y2="12" />
    <line x1="12" y1="20" x2="12" y2="6" />
    <line x1="19" y1="20" x2="19" y2="14" />
  </Svg>
);
