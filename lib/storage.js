// ---------------------------------------------------------------------------
// lib/storage.js
// All localStorage access lives here so keys are in one place and every read
// is SSR-safe (guards against `window` being undefined during server render).
// ---------------------------------------------------------------------------

// Clearly-namespaced keys, versioned so the shape can evolve later.
export const KEYS = {
  PROGRESS: "backcore.progress.v1",
  THEME: "backcore.theme.v1",
  PREFS: "backcore.prefs.v1", // sound / voice toggles
};

const isBrowser = () => typeof window !== "undefined";

// --- generic helpers -------------------------------------------------------
function readJSON(key, fallback) {
  if (!isBrowser()) return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeJSON(key, value) {
  if (!isBrowser()) return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Storage can be full or blocked (private mode). Fail quietly.
  }
}

// --- progress --------------------------------------------------------------
// Shape:
// {
//   startDate: "YYYY-MM-DD" | null,   // first day a session was completed
//   completedDates: ["YYYY-MM-DD"],   // unique days completed
//   totalSessions: number             // every finished session (repeats count)
// }
const EMPTY_PROGRESS = {
  startDate: null,
  completedDates: [],
  totalSessions: 0,
};

export function loadProgress() {
  const p = readJSON(KEYS.PROGRESS, EMPTY_PROGRESS);
  // Defensive defaults in case an older/partial object is found.
  return {
    startDate: p.startDate ?? null,
    completedDates: Array.isArray(p.completedDates) ? p.completedDates : [],
    totalSessions: typeof p.totalSessions === "number" ? p.totalSessions : 0,
  };
}

export function saveProgress(progress) {
  writeJSON(KEYS.PROGRESS, progress);
}

export function resetProgress() {
  saveProgress(EMPTY_PROGRESS);
  return { ...EMPTY_PROGRESS };
}

// --- preferences (sound / voice) ------------------------------------------
const DEFAULT_PREFS = { sound: true, voice: true };

export function loadPrefs() {
  const p = readJSON(KEYS.PREFS, DEFAULT_PREFS);
  return {
    sound: p.sound !== false,
    voice: p.voice !== false,
  };
}

export function savePrefs(prefs) {
  writeJSON(KEYS.PREFS, prefs);
}

// --- theme -----------------------------------------------------------------
export function loadTheme() {
  if (!isBrowser()) return null;
  try {
    return window.localStorage.getItem(KEYS.THEME);
  } catch {
    return null;
  }
}

export function saveTheme(theme) {
  if (!isBrowser()) return;
  try {
    window.localStorage.setItem(KEYS.THEME, theme);
  } catch {
    /* ignore */
  }
}
