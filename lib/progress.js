// ---------------------------------------------------------------------------
// lib/progress.js
// Pure date helpers + stats derived from the progress object.
// Kept separate from storage so the maths is easy to read and test.
// ---------------------------------------------------------------------------

import { PROGRAM_DAYS } from "./routine";

// Local "YYYY-MM-DD" for a given Date (defaults to now). Uses local time so a
// session at 11pm counts as today, not tomorrow in UTC.
export function toDateKey(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function todayKey() {
  return toDateKey(new Date());
}

// Add `n` days to a "YYYY-MM-DD" key and return a new key.
export function addDays(dateKey, n) {
  const [y, m, d] = dateKey.split("-").map(Number);
  const dt = new Date(y, m - 1, d);
  dt.setDate(dt.getDate() + n);
  return toDateKey(dt);
}

// Whole-day difference (a - b) between two date keys.
export function daysBetween(aKey, bKey) {
  const [ay, am, ad] = aKey.split("-").map(Number);
  const [by, bm, bd] = bKey.split("-").map(Number);
  const a = new Date(ay, am - 1, ad);
  const b = new Date(by, bm - 1, bd);
  return Math.round((a - b) / 86400000);
}

export function isCompletedToday(progress) {
  return progress.completedDates.includes(todayKey());
}

// Current streak = consecutive completed days ending today OR yesterday.
// (Ending yesterday too, so the streak doesn't read 0 before you train today.)
export function currentStreak(progress) {
  const set = new Set(progress.completedDates);
  const today = todayKey();
  const yesterday = addDays(today, -1);

  // Pick where to start counting back from.
  let cursor;
  if (set.has(today)) cursor = today;
  else if (set.has(yesterday)) cursor = yesterday;
  else return 0;

  let streak = 0;
  while (set.has(cursor)) {
    streak += 1;
    cursor = addDays(cursor, -1);
  }
  return streak;
}

// Stats bundle for the dashboard.
export function getStats(progress) {
  const completedDays = progress.completedDates.length;
  const percent = Math.min(
    100,
    Math.round((completedDays / PROGRAM_DAYS) * 100)
  );
  return {
    completedDays,
    totalSessions: progress.totalSessions,
    streak: currentStreak(progress),
    percent,
    programDays: PROGRAM_DAYS,
  };
}

// Build the 30 cells for the tracker.
// Each unique completed date fills the next cell in order (Day 1..30), so the
// program is forgiving of gaps — missing a day doesn't burn a slot.
// Returns: [{ day, dateKey|null, completed, isToday }]
export function buildTracker(progress) {
  const sorted = [...progress.completedDates].sort();
  const today = todayKey();
  const cells = [];
  for (let i = 0; i < PROGRAM_DAYS; i++) {
    const dateKey = sorted[i] ?? null;
    cells.push({
      day: i + 1,
      dateKey,
      completed: Boolean(dateKey),
      isToday: dateKey === today,
    });
  }
  return cells;
}

// Apply a finished session to a progress object, returning a NEW object.
// - Marks today complete (idempotent for the day).
// - Always increments totalSessions (repeats in one day still count).
// - Sets startDate the first time.
export function applyCompletion(progress) {
  const today = todayKey();
  const completedDates = progress.completedDates.includes(today)
    ? progress.completedDates
    : [...progress.completedDates, today].sort();

  return {
    startDate: progress.startDate ?? today,
    completedDates,
    totalSessions: progress.totalSessions + 1,
  };
}
