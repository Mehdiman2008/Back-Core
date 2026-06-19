// ---------------------------------------------------------------------------
// lib/routine.js
// The exercise library + the logic that builds the full ordered session.
// Edit DURATIONS, REST_SECONDS or the CIRCUIT array here to change the routine.
// ---------------------------------------------------------------------------

// How long (seconds) to rest between two movements.
export const REST_SECONDS = 10;

// A short lead-in before the very first movement so you can get into position.
export const GET_READY_SECONDS = 5;

// How many times the circuit is repeated. Spec: circuit done twice.
export const CIRCUIT_ROUNDS = 2;

// ---------------------------------------------------------------------------
// The exercise library. `id` is used as a stable key + to pick the SVG.
// `cues` = key form cues, `mistakes` = common mistakes to avoid.
// ---------------------------------------------------------------------------
export const EXERCISES = {
  birdDog: {
    id: "birdDog",
    name: "Bird Dog",
    duration: 60,
    cues: [
      "Keep your spine neutral.",
      "Brace the core gently.",
      "Extend the opposite arm and leg slowly.",
      "Do not rotate the hips.",
      "Move with control.",
    ],
    mistakes: [
      "Arching the lower back.",
      "Lifting the leg too high.",
      "Rushing the movement.",
    ],
  },
  sidePlankRight: {
    id: "sidePlankRight",
    name: "Side Plank — Right",
    duration: 30,
    cues: [
      "Elbow directly under the shoulder.",
      "Keep your body in a straight line.",
      "Brace the core and glutes.",
      "Do not let the hips drop.",
    ],
    mistakes: [
      "Shoulder collapsing.",
      "Hips sagging.",
      "Holding your breath.",
    ],
  },
  sidePlankLeft: {
    id: "sidePlankLeft",
    name: "Side Plank — Left",
    duration: 30,
    cues: [
      "Elbow directly under the shoulder.",
      "Keep your body in a straight line.",
      "Brace the core and glutes.",
      "Do not let the hips drop.",
    ],
    mistakes: [
      "Shoulder collapsing.",
      "Hips sagging.",
      "Holding your breath.",
    ],
  },
  curlUp: {
    id: "curlUp",
    name: "Modified Curl-Up",
    duration: 60,
    cues: [
      "One knee bent, one leg straight.",
      "Hands under the lower back to keep a neutral spine.",
      "Lift head and shoulders slightly.",
      "Do not crunch aggressively.",
      "Keep your neck neutral.",
    ],
    mistakes: [
      "Pulling on the neck.",
      "Flattening the lower back.",
      "Moving too fast.",
    ],
  },
};

// The order of movements within one circuit.
const CIRCUIT = [
  EXERCISES.birdDog,
  EXERCISES.sidePlankRight,
  EXERCISES.sidePlankLeft,
  EXERCISES.curlUp,
];

// ---------------------------------------------------------------------------
// buildSession()
// Returns a flat, ordered list of "steps". Each step is one of:
//   { type: "getready", duration }
//   { type: "exercise", exercise, duration, round, exerciseIndex }
//   { type: "rest",     duration, next }   // `next` is the upcoming exercise
// The player walks straight down this list.
// ---------------------------------------------------------------------------
export function buildSession() {
  const steps = [];

  // Lead-in.
  steps.push({ type: "getready", duration: GET_READY_SECONDS });

  let exerciseIndex = 0; // 1-based counter across the whole session
  const totalExercises = CIRCUIT.length * CIRCUIT_ROUNDS;

  for (let round = 1; round <= CIRCUIT_ROUNDS; round++) {
    CIRCUIT.forEach((exercise) => {
      exerciseIndex += 1;

      steps.push({
        type: "exercise",
        exercise,
        duration: exercise.duration,
        round,
        exerciseIndex,
        totalExercises,
      });

      // Add a rest after every exercise except the very last one.
      if (exerciseIndex < totalExercises) {
        // Figure out which exercise comes next so we can announce it.
        const flat = [];
        for (let r = 1; r <= CIRCUIT_ROUNDS; r++) {
          CIRCUIT.forEach((ex) => flat.push(ex));
        }
        const next = flat[exerciseIndex]; // exerciseIndex is 1-based -> next item
        steps.push({ type: "rest", duration: REST_SECONDS, next });
      }
    });
  }

  return steps;
}

// Total session length in seconds (used on the home screen).
export function sessionDurationSeconds() {
  return buildSession().reduce((sum, step) => sum + step.duration, 0);
}

// A nice "6 min 25 sec" / "7:15" style string.
export function formatClock(totalSeconds) {
  const m = Math.floor(totalSeconds / 60);
  const s = totalSeconds % 60;
  return `${m}:${String(s).padStart(2, "0")}`;
}

// Total number of program days.
export const PROGRAM_DAYS = 30;
