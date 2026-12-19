import useLocalStorage from "./hooks/useLocalStorage";
import { today } from "./utils/dates";
import WorkoutForm from "./components/WorkoutForm";
import SetList from "./components/SetList";
import RecordsTable from "./components/RecordsTable";
import WeeklyVolume from "./components/WeeklyVolume";
import BodyweightLog from "./components/BodyweightLog";

export default function App() {
  const [sets, setSets] = useLocalStorage("sets", []);

  const exercises = [...new Set(sets.map((s) => s.exercise))].sort();

  function addSet(data) {
    const newSet = { ...data, id: Date.now(), date: today() };
    setSets([...sets, newSet]);
  }

  return (
    <>
      <header className="topbar">
        <div className="topbar-inner">
          <h1>
            Gym<span>Tracker</span>
          </h1>
          <span className="date">{today()}</span>
        </div>
      </header>
      <div className="app">
        <WorkoutForm onAdd={addSet} exercises={exercises} />
        <SetList sets={sets} exercises={exercises} />
        <RecordsTable sets={sets} />
        <WeeklyVolume sets={sets} />
        <BodyweightLog />
      </div>
    </>
  );
}
