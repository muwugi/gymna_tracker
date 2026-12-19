import { describe, it, expect } from "vitest";
import { weekStart, addDays } from "../src/utils/dates";

describe("dates", () => {
  it("weekStart gives the monday", () => {
    expect(weekStart("2026-12-19")).toBe("2026-12-14");
  });

  it("weekStart on a monday is itself", () => {
    expect(weekStart("2026-12-14")).toBe("2026-12-14");
  });

  it("addDays crosses month end", () => {
    expect(addDays("2026-12-30", 3)).toBe("2027-01-02");
  });
});

// TODO: tests for components
