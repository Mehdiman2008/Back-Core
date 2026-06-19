// ---------------------------------------------------------------------------
// lib/audio.js
// Beeps via the Web Audio API + voice cues via SpeechSynthesis.
//
// Mobile browsers block audio until a user gesture happens. Call unlockAudio()
// from inside a click handler (the "Start Routine" button) to enable sound.
// Every function no-ops safely on the server or when the API is unavailable.
// ---------------------------------------------------------------------------

let audioCtx = null;

function getCtx() {
  if (typeof window === "undefined") return null;
  if (!audioCtx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    audioCtx = new AC();
  }
  return audioCtx;
}

// Must be called from a user gesture to satisfy autoplay policies.
export function unlockAudio() {
  const ctx = getCtx();
  if (ctx && ctx.state === "suspended") {
    ctx.resume().catch(() => {});
  }
  // Nudge the speech engine awake on some browsers.
  if (typeof window !== "undefined" && window.speechSynthesis) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      /* ignore */
    }
  }
}

// Play a single tone. `type` is an oscillator type (sine/square/triangle).
function tone(freq, durationMs, { type = "sine", gain = 0.18, when = 0 } = {}) {
  const ctx = getCtx();
  if (!ctx) return;
  const start = ctx.currentTime + when;
  const osc = ctx.createOscillator();
  const amp = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, start);

  // Quick attack + smooth release to avoid clicks.
  amp.gain.setValueAtTime(0.0001, start);
  amp.gain.exponentialRampToValueAtTime(gain, start + 0.01);
  amp.gain.exponentialRampToValueAtTime(0.0001, start + durationMs / 1000);

  osc.connect(amp).connect(ctx.destination);
  osc.start(start);
  osc.stop(start + durationMs / 1000 + 0.02);
}

// --- semantic cues ---------------------------------------------------------

// Soft tick for the final 3-2-1 countdown.
export function tick() {
  tone(660, 90, { type: "sine", gain: 0.12 });
}

// Rising two-tone when an exercise begins.
export function startBeep() {
  tone(523.25, 120, { type: "sine", gain: 0.2 }); // C5
  tone(783.99, 160, { type: "sine", gain: 0.2, when: 0.13 }); // G5
}

// Lower, calmer tone when a rest begins.
export function restBeep() {
  tone(392.0, 200, { type: "sine", gain: 0.18 }); // G4
}

// Pleasant 3-note arpeggio when the whole session is done.
export function completeChime() {
  tone(523.25, 180, { type: "sine", gain: 0.2, when: 0.0 }); // C5
  tone(659.25, 180, { type: "sine", gain: 0.2, when: 0.18 }); // E5
  tone(783.99, 320, { type: "sine", gain: 0.22, when: 0.36 }); // G5
}

// --- voice -----------------------------------------------------------------
export function speak(text) {
  if (typeof window === "undefined" || !window.speechSynthesis) return;
  try {
    const u = new SpeechSynthesisUtterance(text);
    u.rate = 1;
    u.pitch = 1;
    u.volume = 1;
    // Cancel anything mid-flight so cues don't stack up.
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(u);
  } catch {
    /* ignore */
  }
}

export function stopSpeech() {
  if (typeof window === "undefined" || !window.speechSynthesis) return;
  try {
    window.speechSynthesis.cancel();
  } catch {
    /* ignore */
  }
}
