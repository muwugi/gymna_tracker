import { describe, it, expect } from "vitest";
import { estimated1RM, personal_records, weeklyVolume } from "../src/utils/stats";

describe("estimated1RM", () => {
  it("returns the weight for a single", () => {
    expect(estimated1RM(150, 1)).toBe(150);
  });

  it("uses epley for higher reps", () => {
    expect(estimated1RM(100, 5)).toBe(116.7);
  });
});

describe("personal_records", () => {
  const sets = [
    { exercise: "bench", weight: 80, reps: 5, date: "2026-12-01" },
    { exercise: "bench", weight: 90, reps: 2, date: "2026-12-02" },
    { exercise: "squat", weight: 120, reps: 3, date: "2026-12-02" },
  ];

  it("groups by exercise", () => {
    expect(personal_records(sets)).toHaveLength(2);
  });

  it("finds the heaviest set", () => {
    const bench = personal_records(sets).find((r) => r.exercise === "bench");
    expect(bench.weight).toBe(90);
  });
});

describe("weeklyVolume", () => {
  const sets = [
    { exercise: "squat", weight: 100, reps: 5, date: "2026-12-14" },
    { exercise: "squat", weight: 100, reps: 5, date: "2026-12-20" },
    { exercise: "squat", weight: 100, reps: 5, date: "2026-12-21" },
  ];

  it("only counts the 7 days from start", () => {
    expect(weeklyVolume(sets, "2026-12-14").squat).toBe(1000);
  });
});
