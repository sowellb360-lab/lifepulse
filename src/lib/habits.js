export function dayKey(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function lastNDays(n = 7) {
  const days = [];
  for (let i = n - 1; i >= 0; i -= 1) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    days.push(dayKey(d));
  }
  return days;
}

export function weekdayLetter(key) {
  return new Date(`${key}T12:00:00`).toLocaleDateString("en-US", { weekday: "narrow" });
}

export function doneOn(habit, key) {
  return (habit?.checkins || []).includes(key);
}

export function streak(habit) {
  const set = new Set(habit?.checkins || []);
  let count = 0;
  const cursor = new Date();
  if (!set.has(dayKey(cursor))) cursor.setDate(cursor.getDate() - 1);
  while (set.has(dayKey(cursor))) {
    count += 1;
    cursor.setDate(cursor.getDate() - 1);
  }
  return count;
}

export function bestStreak(habits = []) {
  return habits.reduce((max, h) => Math.max(max, streak(h)), 0);
}

export function goalPercent(goal) {
  const target = Number(goal?.target_value) || 0;
  const current = Number(goal?.current_value) || 0;
  if (target <= 0) return 0;
  return Math.max(0, Math.min(100, Math.round((current / target) * 100)));
}

export function todayLabel() {
  return new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });
}