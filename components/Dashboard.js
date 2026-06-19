"use client";

// ---------------------------------------------------------------------------
// components/Dashboard.js
// Home screen. Purely presentational — all data/handlers come from page.js.
// ---------------------------------------------------------------------------

import {
  PlayIcon,
  CheckIcon,
  FlameIcon,
  CalendarIcon,
  ChartIcon,
} from "./Icons";
import {
  EXERCISES,
  CIRCUIT_ROUNDS,
  REST_SECONDS,
  formatClock,
  sessionDurationSeconds,
} from "@/lib/routine";

// The four movements, in order, for the preview list.
const PREVIEW = [
  EXERCISES.birdDog,
  EXERCISES.sidePlankRight,
  EXERCISES.sidePlankLeft,
  EXERCISES.curlUp,
];

export default function Dashboard({ stats, tracker, isDoneToday, onStart, onReset }) {
  const total = formatClock(sessionDurationSeconds());

  return (
    <div className="fade-in">
      {/* Today card --------------------------------------------------------- */}
      <div className="card today">
        <div className="today-head">
          <div>
            <div className="today-eyebrow">Today</div>
            <h1 className="today-title">Core & Lower-Back</h1>
            <div className="today-sub">
              One circuit, twice · about {total} min
            </div>
          </div>
          {isDoneToday && (
            <span className="today-badge">
              <CheckIcon size={15} /> Done
            </span>
          )}
        </div>

        <button
          className={`start-btn${isDoneToday ? " is-done" : ""}`}
          onClick={onStart}
        >
          <PlayIcon size={20} />
          {isDoneToday ? "Do it again" : "Start routine"}
        </button>
      </div>

      {/* Stats -------------------------------------------------------------- */}
      <div className="section-title">
        <ChartIcon size={15} /> Your progress
      </div>

      <div className="stats-grid">
        <div className="card stat">
          <div className="stat-top">
            <FlameIcon size={15} /> Current streak
          </div>
          <div className="stat-value">
            {stats.streak}
            <span className="stat-unit">{stats.streak === 1 ? "day" : "days"}</span>
          </div>
        </div>

        <div className="card stat">
          <div className="stat-top">
            <CheckIcon size={15} /> Completed days
          </div>
          <div className="stat-value">
            {stats.completedDays}
            <span className="stat-unit">/ {stats.programDays}</span>
          </div>
        </div>

        <div className="card stat">
          <div className="stat-top">
            <PlayIcon size={14} /> Total sessions
          </div>
          <div className="stat-value">{stats.totalSessions}</div>
        </div>

        <div className="card stat">
          <div className="stat-top">
            <CalendarIcon size={15} /> Program
          </div>
          <div className="stat-value">
            {stats.percent}
            <span className="stat-unit">%</span>
          </div>
        </div>
      </div>

      {/* 30-day completion bar --------------------------------------------- */}
      <div className="card progress" style={{ marginTop: 12 }}>
        <div className="progress-row">
          <span className="progress-label">30-day completion</span>
          <span className="progress-pct">{stats.percent}%</span>
        </div>
        <div className="progress-track">
          <div className="progress-fill" style={{ width: `${stats.percent}%` }} />
        </div>
      </div>

      {/* 30-day tracker ----------------------------------------------------- */}
      <div className="section-title">
        <CalendarIcon size={15} /> 30-day tracker
      </div>
      <div className="card tracker">
        <div className="tracker-grid">
          {tracker.map((cell) => (
            <div
              key={cell.day}
              className={`tracker-cell${cell.completed ? " done" : ""}${
                cell.isToday ? " today" : ""
              }`}
              title={cell.dateKey ? `Day ${cell.day} · ${cell.dateKey}` : `Day ${cell.day}`}
            >
              {cell.completed ? (
                <CheckIcon size={15} className="tracker-check" />
              ) : (
                cell.day
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Routine preview ---------------------------------------------------- */}
      <div className="section-title">Today’s circuit</div>
      <div className="card routine-list">
        {PREVIEW.map((ex, i) => (
          <div className="routine-item" key={ex.id}>
            <span className="routine-num">{i + 1}</span>
            <span className="routine-name">{ex.name}</span>
            <span className="routine-dur">{ex.duration}s</span>
          </div>
        ))}
        <div className="routine-foot">
          Repeated {CIRCUIT_ROUNDS}× with {REST_SECONDS}s rests between moves.
        </div>
      </div>

      {/* Safety disclaimer -------------------------------------------------- */}
      <p className="disclaimer">
        This app is for general fitness guidance only. Stop if you feel pain,
        numbness, or symptoms. Consult a qualified clinician if you have back
        pain or medical concerns.
      </p>

      {/* Reset -------------------------------------------------------------- */}
      <div className="reset-row">
        <button className="text-btn danger" onClick={onReset}>
          Reset all progress
        </button>
      </div>
    </div>
  );
}
