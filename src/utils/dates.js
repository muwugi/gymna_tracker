// dates are stored as YYYY-MM-DD strings

function toISO(d) {
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${m}-${day}`;
}

export function today() {
  return toISO(new Date());
}

// monday of the week that contains `day`
export function weekStart(day) {
  const d = day ? new Date(day + "T00:00:00") : new Date();
  const offset = (d.getDay() + 6) % 7;
  d.setDate(d.getDate() - offset);
  return toISO(d);
}

export function addDays(day, n) {
  const d = new Date(day + "T00:00:00");
  d.setDate(d.getDate() + n);
  return toISO(d);
}
