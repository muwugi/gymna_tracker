import { weeklyVolume } from "../utils/stats";
import { weekStart } from "../utils/dates";

export default function WeeklyVolume({ sets }) {
  const start = weekStart();
  const volume = weeklyVolume(sets, start);
  const entries = Object.entries(volume);
  const max = Math.max(...entries.map(([, v]) => v), 1);

  return (
    <div className="card week">
      <h2>This week</h2>
      <p className="muted">Monday {start}</p>
      {entries.length === 0 ? (
        <p className="muted">No sets this week.</p>
      ) : (
        entries.map(([name, vol]) => (
          <div key={name}>
            <div className="bar-label">
              <span>{name}</span>
              <span>{Math.round(vol)} kg</span>
            </div>
            <div className="bar-track">
              <div className="bar-fill" style={{ width: `${(vol / max) * 100}%` }} />
            </div>
          </div>
        ))
      )}
    </div>
  );
}
