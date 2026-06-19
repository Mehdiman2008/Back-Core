"use client";

// ---------------------------------------------------------------------------
// components/RoutinePlayer.js
// The guided session. Drives an accurate countdown for each step using
// performance.now() timestamps (so it never drifts and survives pause/resume),
// fires beep + voice cues on every transition, and offers manual controls.
// ---------------------------------------------------------------------------

import { useEffect, useMemo, useRef, useState } from "react";
import { buildSession } from "@/lib/routine";
import {
  startBeep,
  restBeep,
  tick,
  completeChime,
  speak,
  stopSpeech,
} from "@/lib/audio";
import {
  ExerciseIllustration,
  RestGraphic,
  GetReadyGraphic,
} from "./Illustrations";
import {
  PlayIcon,
  PauseIcon,
  NextIcon,
  PrevIcon,
  RestartIcon,
} from "./Icons";

// "Side Plank — Right" -> "Side Plank Right" for cleaner speech.
const spoken = (name) => name.replace(/\s—\s/g, " ");

export default function RoutinePlayer({ prefs, onExit, onComplete }) {
  // The full ordered step list is built once.
  const steps = useMemo(() => buildSession(), []);

  const [stepIndex, setStepIndex] = useState(0);
  const [remainingMs, setRemainingMs] = useState(steps[0].duration * 1000);
  const [running, setRunning] = useState(false);

  // --- refs the animation loop reads (kept in sync with state) -------------
  const stepsRef = useRef(steps);
  const stepIndexRef = useRef(0);
  const runningRef = useRef(false);
  const endTimeRef = useRef(0); // performance.now() target for current step
  const remainingRef = useRef(steps[0].duration * 1000);
  const lastSecRef = useRef(null);
  const rafRef = useRef(0);

  // Mirror prefs into refs so cues respect the latest toggle mid-session.
  const soundRef = useRef(prefs.sound);
  const voiceRef = useRef(prefs.voice);
  useEffect(() => {
    soundRef.current = prefs.sound;
    voiceRef.current = prefs.voice;
  }, [prefs]);

  // --- audio + voice cues on entering a step -------------------------------
  function fireEntryCues(step) {
    if (step.type === "getready") {
      if (voiceRef.current) speak("Get ready");
    } else if (step.type === "exercise") {
      if (soundRef.current) startBeep();
      if (voiceRef.current) speak("Start " + spoken(step.exercise.name));
    } else if (step.type === "rest") {
      if (soundRef.current) restBeep();
      if (voiceRef.current) speak("Rest. Next: " + spoken(step.next.name));
    }
  }

  // --- the animation frame loop --------------------------------------------
  function loop() {
    if (!runningRef.current) return;
    const now = performance.now();
    let remaining = endTimeRef.current - now;
    if (remaining < 0) remaining = 0;

    remainingRef.current = remaining;
    setRemainingMs(remaining);

    // 3-2-1 countdown ticks (once per second).
    const secs = Math.ceil(remaining / 1000);
    if (secs !== lastSecRef.current) {
      if (secs <= 3 && secs >= 1 && soundRef.current) tick();
      lastSecRef.current = secs;
    }

    if (remaining <= 0) {
      handleStepEnd();
      return;
    }
    rafRef.current = requestAnimationFrame(loop);
  }

  // Move to a specific step: reset its timer, fire cues, keep running state.
  function enterStep(index) {
    cancelAnimationFrame(rafRef.current);
    const step = stepsRef.current[index];
    const ms = step.duration * 1000;

    setStepIndex(index);
    stepIndexRef.current = index;
    remainingRef.current = ms;
    setRemainingMs(ms);
    lastSecRef.current = Math.ceil(ms / 1000);

    fireEntryCues(step);

    if (runningRef.current) {
      endTimeRef.current = performance.now() + ms;
      rafRef.current = requestAnimationFrame(loop);
    }
  }

  // Auto-advance when a step's timer reaches zero.
  function handleStepEnd() {
    const all = stepsRef.current;
    const idx = stepIndexRef.current;
    if (idx < all.length - 1) {
      enterStep(idx + 1);
    } else {
      finish();
    }
  }

  function finish() {
    runningRef.current = false;
    cancelAnimationFrame(rafRef.current);
    if (soundRef.current) completeChime();
    if (voiceRef.current) speak("Session complete");
    onComplete();
  }

  // --- manual controls ------------------------------------------------------
  function togglePause() {
    if (runningRef.current) {
      // pause
      runningRef.current = false;
      setRunning(false);
      cancelAnimationFrame(rafRef.current);
      remainingRef.current = Math.max(0, endTimeRef.current - performance.now());
      setRemainingMs(remainingRef.current);
      stopSpeech();
    } else {
      // resume
      runningRef.current = true;
      setRunning(true);
      endTimeRef.current = performance.now() + remainingRef.current;
      lastSecRef.current = Math.ceil(remainingRef.current / 1000);
      rafRef.current = requestAnimationFrame(loop);
    }
  }

  function nextExercise() {
    const all = stepsRef.current;
    for (let i = stepIndexRef.current + 1; i < all.length; i++) {
      if (all[i].type === "exercise") return enterStep(i);
    }
    finish(); // no exercise ahead -> end session
  }

  function prevExercise() {
    const all = stepsRef.current;
    const idx = stepIndexRef.current;
    const cur = all[idx];
    const elapsed = cur.duration * 1000 - remainingRef.current;
    // If we're a few seconds into an exercise, restart it instead of skipping.
    if (cur.type === "exercise" && elapsed > 2500) return enterStep(idx);
    for (let i = idx - 1; i >= 0; i--) {
      if (all[i].type === "exercise") return enterStep(i);
    }
    enterStep(idx); // nothing before -> restart current
  }

  function restartSession() {
    runningRef.current = true;
    setRunning(true);
    enterStep(0);
  }

  // --- start on mount, clean up on unmount ---------------------------------
  useEffect(() => {
    runningRef.current = true;
    setRunning(true);
    enterStep(0);
    return () => {
      cancelAnimationFrame(rafRef.current);
      stopSpeech();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // --- derived view data ----------------------------------------------------
  const step = steps[stepIndex];
  const totalMs = step.duration * 1000;
  const fraction = totalMs > 0 ? Math.max(0, remainingMs / totalMs) : 0;
  const secondsLeft = Math.max(0, Math.ceil(remainingMs / 1000));

  // Phase colour + label.
  const isRest = step.type === "rest";
  const phaseColor = isRest ? "var(--rest)" : "var(--accent)";
  const phaseLabel =
    step.type === "exercise"
      ? "Exercise"
      : step.type === "rest"
      ? "Rest"
      : "Get ready";

  const stepCounter =
    step.type === "exercise"
      ? `Move ${step.exerciseIndex} of ${step.totalExercises}`
      : step.type === "rest"
      ? "Short rest"
      : "Starting";

  // Ring geometry (viewBox 0 0 100 100).
  const R = 45;
  const C = 2 * Math.PI * R;
  const dashoffset = C * (1 - fraction);

  return (
    <div className="player fade-in" style={{ "--phase": phaseColor }}>
      {/* header */}
      <div className="player-top">
        <span className="phase-tag">{phaseLabel}</span>
        <span className="phase-step">{stepCounter}</span>
        <button className="player-quit" onClick={onExit}>
          Quit
        </button>
      </div>

      {/* timer ring */}
      <div className="timer-wrap">
        <svg className="timer-ring" viewBox="0 0 100 100">
          <circle className="track" cx="50" cy="50" r={R} fill="none" strokeWidth="7" />
          <circle
            className="value"
            cx="50"
            cy="50"
            r={R}
            fill="none"
            strokeWidth="7"
            strokeLinecap="round"
            strokeDasharray={C}
            strokeDashoffset={dashoffset}
          />
        </svg>
        <div className="timer-center">
          <div className="timer-num">{secondsLeft}</div>
          <div className="timer-of">seconds</div>
        </div>
      </div>

      {/* exercise name / phase title */}
      <div className="exercise-head">
        {step.type === "exercise" ? (
          <>
            <h2 className="exercise-name">{step.exercise.name}</h2>
            <div className="exercise-round">
              Round {step.round} of {Math.max(...steps.filter((s) => s.round).map((s) => s.round))}
            </div>
          </>
        ) : step.type === "rest" ? (
          <h2 className="exercise-name">Rest</h2>
        ) : (
          <h2 className="exercise-name">Get ready</h2>
        )}
      </div>

      {/* illustration */}
      <div className="illustration-card">
        {step.type === "exercise" ? (
          <ExerciseIllustration id={step.exercise.id} />
        ) : step.type === "rest" ? (
          <RestGraphic />
        ) : (
          <GetReadyGraphic />
        )}
      </div>

      {/* guidance OR up-next */}
      {step.type === "exercise" ? (
        <div className="guide">
          <div className="card guide-block">
            <p className="guide-title cue">Form cues</p>
            <ul className="guide-list">
              {step.exercise.cues.map((c, i) => (
                <li key={i}>{c}</li>
              ))}
            </ul>
          </div>
          <div className="card guide-block">
            <p className="guide-title avoid">Avoid</p>
            <ul className="guide-list">
              {step.exercise.mistakes.map((m, i) => (
                <li key={i}>{m}</li>
              ))}
            </ul>
          </div>
        </div>
      ) : step.type === "rest" ? (
        <div className="card upnext">
          <div className="upnext-label">Up next</div>
          <div className="upnext-name">{step.next.name}</div>
        </div>
      ) : (
        <div className="card upnext">
          <div className="upnext-label">First move</div>
          <div className="upnext-name">{steps[1]?.exercise?.name}</div>
        </div>
      )}

      {/* controls */}
      <div className="controls">
        <button className="control-btn" onClick={prevExercise} aria-label="Previous exercise">
          <PrevIcon />
        </button>
        <button
          className="control-btn primary"
          onClick={togglePause}
          aria-label={running ? "Pause" : "Resume"}
        >
          {running ? <PauseIcon size={28} /> : <PlayIcon size={28} />}
        </button>
        <button className="control-btn" onClick={nextExercise} aria-label="Next exercise">
          <NextIcon />
        </button>
      </div>
      <div className="controls-sub">
        <button className="text-btn" onClick={restartSession}>
          <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
            <RestartIcon size={15} /> Restart session
          </span>
        </button>
      </div>
    </div>
  );
}
