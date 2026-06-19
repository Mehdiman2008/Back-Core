"use client";

// ---------------------------------------------------------------------------
// components/Completion.js
// Shown when a session ends. The day is only recorded when the user taps
// "Mark today complete" (handled in page.js), after which updated stats appear.
// ---------------------------------------------------------------------------

import { CheckIcon } from "./Icons";

function encouragement(stats, marked) {
  if (!marked) return "You finished the full circuit. Lock it in below.";
  if (stats.streak >= 7)
    return `${stats.streak} days straight — this is exactly how posture retrains. Keep showing up.`;
  if (stats.streak >= 3)
    return `${stats.streak}-day streak. Your core is getting steadier each session.`;
  if (stats.percent >= 100)
    return "All 30 days done. Outstanding work — consider keeping it as a weekly habit.";
  return "Nice work. Small, consistent sessions beat the occasional hard one.";
}

export default function Completion({ stats, marked, onMark, onHome }) {
  return (
    <div className="complete fade-in">
      <div className="complete-check">
        <CheckIcon size={44} />
      </div>

      <h1 className="complete-title">Session complete</h1>
      <p className="complete-msg">{encouragement(stats, marked)}</p>

      {marked && (
        <div className="complete-stats">
          <div className="complete-stat">
            <span className="v">{stats.streak}</span>
            <span className="l">Streak</span>
          </div>
          <div className="complete-stat">
            <span className="v">
              {stats.completedDays}/{stats.programDays}
            </span>
            <span className="l">Days</span>
          </div>
          <div className="complete-stat">
            <span className="v">{stats.percent}%</span>
            <span className="l">Program</span>
          </div>
        </div>
      )}

      <div className="complete-actions">
        <button
          className={`mark-btn${marked ? " is-done" : ""}`}
          onClick={onMark}
          disabled={marked}
        >
          <CheckIcon size={20} />
          {marked ? "Marked complete" : "Mark today complete"}
        </button>
        <button className="ghost-btn" onClick={onHome}>
          Back to home
        </button>
      </div>
    </div>
  );
}
