import { addDays } from "./dates";

// Epley formula
export function estimated1RM(weight, reps) {
  if (reps === 1) return weight;
  return Math.round(weight * (1 + reps / 30) * 10) / 10;
}

export function personal_records(sets) {
  const best = {};
  sets.forEach((s) => {
    const e1rm = estimated1RM(s.weight, s.reps);
    if (!best[s.exercise]) {
      best[s.exercise] = { exercise: s.exercise, weight: s.weight, e1rm };
      return;
    }
    if (s.weight > best[s.exercise].weight) best[s.exercise].weight = s.weight;
    if (e1rm > best[s.exercise].e1rm) best[s.exercise].e1rm = e1rm;
  });
  return Object.values(best);
}

// returns { squat: 1500, bench: 800 }
export function weeklyVolume(sets, start) {
  const end = addDays(start, 7);
  const result = {};
  sets
    .filter((s) => s.date >= start && s.date < end)
    .forEach((s) => {
      result[s.exercise] = (result[s.exercise] || 0) + s.weight * s.reps;
    });
  return result;
}

// TODO: number of training days per month
export function workoutDays() {}
