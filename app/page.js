"use client";

// ---------------------------------------------------------------------------
// app/page.js
// The single-page app. Holds all state (progress, theme, sound/voice prefs)
// and switches between three screens: home -> routine -> complete.
// ---------------------------------------------------------------------------

import { useEffect, useState } from "react";

import Dashboard from "@/components/Dashboard";
import RoutinePlayer from "@/components/RoutinePlayer";
import Completion from "@/components/Completion";
import {
  SunIcon,
  MoonIcon,
  SoundOnIcon,
  SoundOffIcon,
  VoiceIcon,
  VoiceOffIcon,
} from "@/components/Icons";

import {
  loadProgress,
  saveProgress,
  resetProgress,
  loadPrefs,
  savePrefs,
  loadTheme,
  saveTheme,
} from "@/lib/storage";
import { getStats, buildTracker, isCompletedToday, applyCompletion } from "@/lib/progress";
import { unlockAudio } from "@/lib/audio";

export default function Page() {
  // Screens: "home" | "routine" | "complete"
  const [screen, setScreen] = useState("home");

  // Defaults below MUST match the server render to avoid hydration mismatch;
  // real values are loaded from localStorage in the effect after mount.
  const [progress, setProgress] = useState({
    startDate: null,
    completedDates: [],
    totalSessions: 0,
  });
  const [prefs, setPrefs] = useState({ sound: true, voice: true });
  const [theme, setTheme] = useState("dark");
  const [markedThisSession, setMarkedThisSession] = useState(false);
  const [mounted, setMounted] = useState(false);

  // Load saved state once on the client.
  useEffect(() => {
    setProgress(loadProgress());
    setPrefs(loadPrefs());
    const t = loadTheme() ||
      (window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark");
    setTheme(t);
    document.documentElement.setAttribute("data-theme", t);
    setMounted(true);
  }, []);

  // Derived data for the dashboard / completion screens.
  const stats = getStats(progress);
  const tracker = buildTracker(progress);
  const doneToday = isCompletedToday(progress);

  // --- handlers -------------------------------------------------------------
  function startRoutine() {
    unlockAudio(); // this click satisfies mobile autoplay rules
    setMarkedThisSession(false);
    setScreen("routine");
  }

  function handleSessionComplete() {
    setScreen("complete");
  }

  function markTodayComplete() {
    const updated = applyCompletion(progress);
    setProgress(updated);
    saveProgress(updated);
    setMarkedThisSession(true);
  }

  function goHome() {
    setScreen("home");
  }

  function handleReset() {
    if (
      typeof window !== "undefined" &&
      !window.confirm("Reset all progress? This clears your streak and completed days.")
    ) {
      return;
    }
    setProgress(resetProgress());
  }

  function toggleTheme() {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    saveTheme(next);
    document.documentElement.setAttribute("data-theme", next);
  }

  function toggleSound() {
    const next = { ...prefs, sound: !prefs.sound };
    setPrefs(next);
    savePrefs(next);
  }

  function toggleVoice() {
    const next = { ...prefs, voice: !prefs.voice };
    setPrefs(next);
    savePrefs(next);
  }

  // --- render ---------------------------------------------------------------
  return (
    <main className="app">
      {/* Top bar only on the home screen; the player runs full-focus. */}
      {screen === "home" && (
        <header className="topbar">
          <div className="brand">
            <span className="brand-mark" aria-hidden="true">
              {/* simple spine/core glyph */}
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
                <path d="M12 3v18" />
                <path d="M8 7h8M8 12h8M8 17h8" />
              </svg>
            </span>
            BackCore
          </div>

          <div className="topbar-actions">
            <button
              className={`icon-btn${prefs.voice ? "" : " is-off"}`}
              onClick={toggleVoice}
              aria-label={prefs.voice ? "Turn voice cues off" : "Turn voice cues on"}
              title="Voice cues"
            >
              {prefs.voice ? <VoiceIcon size={20} /> : <VoiceOffIcon size={20} />}
            </button>
            <button
              className={`icon-btn${prefs.sound ? "" : " is-off"}`}
              onClick={toggleSound}
              aria-label={prefs.sound ? "Turn beeps off" : "Turn beeps on"}
              title="Beeps"
            >
              {prefs.sound ? <SoundOnIcon size={20} /> : <SoundOffIcon size={20} />}
            </button>
            <button
              className="icon-btn"
              onClick={toggleTheme}
              aria-label="Toggle light / dark mode"
              title="Theme"
            >
              {theme === "dark" ? <SunIcon size={20} /> : <MoonIcon size={20} />}
            </button>
          </div>
        </header>
      )}

      {screen === "home" && (
        <Dashboard
          stats={stats}
          tracker={tracker}
          isDoneToday={doneToday}
          onStart={startRoutine}
          onReset={handleReset}
        />
      )}

      {screen === "routine" && (
        <RoutinePlayer
          prefs={prefs}
          onExit={goHome}
          onComplete={handleSessionComplete}
        />
      )}

      {screen === "complete" && (
        <Completion
          stats={stats}
          marked={markedThisSession}
          onMark={markTodayComplete}
          onHome={goHome}
        />
      )}
    </main>
  );
}
