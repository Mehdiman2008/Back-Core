// ---------------------------------------------------------------------------
// components/Illustrations.js
// Lightweight, dependency-free SVG line figures for each exercise plus the
// rest / get-ready / complete phases. Strokes use `currentColor`, so the
// parent sets the colour (teal for exercise, amber for rest, etc.).
// ---------------------------------------------------------------------------

const FLOOR = "var(--muted)";

function Frame({ children, label }) {
  return (
    <svg
      viewBox="0 0 200 120"
      role="img"
      aria-label={label}
      className="illustration"
      preserveAspectRatio="xMidYMid meet"
    >
      {/* floor line */}
      <line x1="18" y1="100" x2="182" y2="100" stroke={FLOOR} strokeWidth="2" strokeLinecap="round" opacity="0.5" />
      <g
        fill="none"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {children}
      </g>
    </svg>
  );
}

function BirdDog() {
  return (
    <Frame label="Bird dog position: opposite arm and leg extended">
      {/* torso */}
      <line x1="80" y1="60" x2="128" y2="64" />
      {/* head */}
      <circle cx="66" cy="54" r="9" fill="currentColor" stroke="none" />
      {/* supporting arm */}
      <line x1="80" y1="60" x2="72" y2="100" />
      {/* supporting (bent) leg */}
      <polyline points="128,64 150,86 150,100" />
      {/* extended arm forward */}
      <line x1="80" y1="60" x2="40" y2="48" />
      {/* extended leg back */}
      <line x1="128" y1="64" x2="176" y2="52" />
    </Frame>
  );
}

function SidePlank({ mirror = false }) {
  return (
    <Frame label="Side plank: body in a straight line on one elbow">
      <g transform={mirror ? "translate(200,0) scale(-1,1)" : undefined}>
        {/* forearm on floor */}
        <line x1="70" y1="100" x2="98" y2="100" />
        {/* upright from elbow to shoulder */}
        <line x1="70" y1="100" x2="70" y2="68" />
        {/* straight body shoulder -> feet */}
        <polyline points="70,68 118,82 166,96" />
        {/* head */}
        <circle cx="60" cy="60" r="9" fill="currentColor" stroke="none" />
        {/* top arm raised */}
        <line x1="70" y1="68" x2="78" y2="40" />
      </g>
    </Frame>
  );
}

function CurlUp() {
  return (
    <Frame label="Modified curl-up: head and shoulders lifted slightly, one knee bent">
      {/* lifted torso */}
      <polyline points="58,80 78,88 120,92" />
      {/* head */}
      <circle cx="50" cy="74" r="9" fill="currentColor" stroke="none" />
      {/* straight leg */}
      <line x1="120" y1="92" x2="180" y2="96" />
      {/* bent leg */}
      <polyline points="120,92 138,68 156,96" />
      {/* hand under lower back hint */}
      <line x1="104" y1="93" x2="116" y2="93" stroke={FLOOR} />
    </Frame>
  );
}

// Public: pick the right figure by exercise id.
export function ExerciseIllustration({ id }) {
  switch (id) {
    case "birdDog":
      return <BirdDog />;
    case "sidePlankRight":
      return <SidePlank />;
    case "sidePlankLeft":
      return <SidePlank mirror />;
    case "curlUp":
      return <CurlUp />;
    default:
      return null;
  }
}

// Phase graphics for non-exercise steps.
export function GetReadyGraphic() {
  return (
    <Frame label="Get ready">
      <circle cx="100" cy="58" r="26" stroke="currentColor" />
      <polyline points="100,42 100,58 113,66" />
    </Frame>
  );
}

export function RestGraphic() {
  return (
    <Frame label="Rest">
      {/* two soft "breathe" arcs */}
      <path d="M64 64 q36 -34 72 0" />
      <path d="M74 76 q26 -22 52 0" opacity="0.6" />
      <circle cx="100" cy="46" r="5" fill="currentColor" stroke="none" />
    </Frame>
  );
}
