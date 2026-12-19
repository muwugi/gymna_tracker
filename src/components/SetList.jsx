import { useState } from "react";

/**
 * Shows logged sets, newest first.
 * Filter by exercise with the dropdown.
 */
export default function SetList({ sets, exercises }) {
  const [filter, setFilter] = useState("");

  const shown = filter ? sets.filter((s) => s.exercise === filter) : sets;
  const sorted = [...shown].sort((a, b) => (a.date < b.date ? 1 : -1));

  return (
    <div className="card history">
      <h2>History</h2>
      <select value={filter} onChange={(e) => setFilter(e.target.value)}>
        <option value="">all exercises</option>
        {exercises.map((ex) => (
          <option key={ex} value={ex}>
            {ex}
          </option>
        ))}
      </select>

      {sorted.length === 0 && <p className="muted">Nothing logged yet.</p>}

      <ul>
        {sorted.slice(0, 30).map((s) => (
          <li key={s.id} className="set-row">
            <div>
              <div className="set-name">{s.exercise}</div>
              <div className="muted">
                {s.date}
                {s.notes ? ` - ${s.notes}` : ""}
              </div>
            </div>
            <span className="pill">
              {s.weight}kg x {s.reps}
            </span>
            {/* TODO: delete / edit buttons */}
          </li>
        ))}
      </ul>
    </div>
  );
}
