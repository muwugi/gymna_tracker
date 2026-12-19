import { useState } from "react";

export default function WorkoutForm({ onAdd, exercises }) {
  const [exercise, setExercise] = useState("");
  const [weight, setWeight] = useState("");
  const [reps, setReps] = useState("");
  const [notes, setNotes] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    // TODO: validate, right now empty or negative values go through
    onAdd({
      exercise: exercise.trim().toLowerCase(),
      weight: parseFloat(weight),
      reps: parseInt(reps),
      notes,
    });
    setWeight("");
    setReps("");
    setNotes("");
  }

  return (
    <form onSubmit={handleSubmit} className="card">
      <h2>Log a set</h2>
      <input
        list="exercise-options"
        placeholder="Exercise"
        value={exercise}
        onChange={(e) => setExercise(e.target.value)}
      />
      <datalist id="exercise-options">
        {exercises.map((ex) => (
          <option key={ex} value={ex} />
        ))}
      </datalist>
      <div className="row">
        <input
          type="number"
          step="0.5"
          placeholder="Weight (kg)"
          value={weight}
          onChange={(e) => setWeight(e.target.value)}
        />
        <input
          type="number"
          placeholder="Reps"
          value={reps}
          onChange={(e) => setReps(e.target.value)}
        />
      </div>
      <input
        placeholder="Notes (optional)"
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
      />
      <button type="submit">Add set</button>
    </form>
  );
}
