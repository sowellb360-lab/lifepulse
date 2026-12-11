import { useCallback, useEffect, useState } from "react";
import { base44 } from "@/api/base44Client";
import { useAuth } from "@/lib/AuthContext";
import { dayKey } from "@/lib/habits";
import { burst, celebrate } from "@/lib/celebrate";
import { playSound } from "@/lib/sounds";

const items = (page) => (Array.isArray(page) ? page : page?.items ?? []);

const EMPTY = { tasks: [], goals: [], habits: [], logs: [] };

// One shared copy of the data for the whole session: every page reads the same
// store, so moving between dashboard, areas, stats and goals never re-reads the
// entities (which is what used to trip the entity_list rate limit).
let cache = null;
let cacheOwner = null;
let inflight = null;
const listeners = new Set();

function publish(next) {
  cache = next;
  listeners.forEach((listener) => listener(next));
}

function fetchAll(ownerId) {
  if (inflight) return inflight;
  inflight = Promise.all([
    base44.entities.Task.list("-created_date", 300),
    base44.entities.Goal.list("-created_date", 200),
    base44.entities.Habit.list("-created_date", 200),
    base44.entities.LogEntry.list("-entry_date", 200),
  ])
    .then(([tasks, goals, habits, logs]) => {
      cacheOwner = ownerId;
      publish({ tasks: items(tasks), goals: items(goals), habits: items(habits), logs: items(logs) });
      return cache;
    })
    .finally(() => {
      inflight = null;
    });
  return inflight;
}

function patch(key, updater) {
  if (!cache) return;
  publish({ ...cache, [key]: updater(cache[key]) });
}

export function useLifeData() {
  const { user } = useAuth();
  const ownerId = user?.id ?? null;
  const [data, setData] = useState(() => ({ ...(cache ?? EMPTY), loading: !cache }));

  useEffect(() => {
    const listener = (next) => setData({ ...(next ?? EMPTY), loading: false });
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  }, []);

  useEffect(() => {
    // Never show one person's data to another: a different signed-in user starts fresh.
    if (cache && ownerId && cacheOwner !== ownerId) {
      cache = null;
      cacheOwner = null;
    }
    if (cache) {
      setData({ ...cache, loading: false });
      return;
    }
    fetchAll(ownerId).catch(() => setData((prev) => ({ ...prev, loading: false })));
  }, [ownerId]);

  const reload = useCallback(async () => {
    await fetchAll(ownerId);
  }, [ownerId]);

  // Edits patch the shared store in memory instead of re-reading every entity.
  const addTask = async ({ title, category = "life", priority = "medium", due_date }) => {
    const created = await base44.entities.Task.create({
      title,
      category,
      priority,
      status: "todo",
      ...(due_date ? { due_date } : {}),
    });
    patch("tasks", (list) => [created, ...list]);
    playSound("add");
  };

  const toggleTask = async (task) => {
    const status = task.status === "done" ? "todo" : "done";
    await base44.entities.Task.update(task.id, { status });
    patch("tasks", (list) => list.map((item) => (item.id === task.id ? { ...item, status } : item)));
    if (status === "done") {
      playSound("complete");
      burst();
    } else {
      playSound("tap");
    }
  };

  const deleteTask = async (task) => {
    await base44.entities.Task.delete(task.id);
    patch("tasks", (list) => list.filter((item) => item.id !== task.id));
  };

  const addGoal = async (goal) => {
    const created = await base44.entities.Goal.create({ current_value: 0, status: "active", ...goal });
    patch("goals", (list) => [created, ...list]);
    playSound("add");
  };

  const setGoalValue = async (goal, value) => {
    const clamped = Math.max(0, value);
    const status = clamped >= Number(goal.target_value) ? "done" : "active";
    await base44.entities.Goal.update(goal.id, { current_value: clamped, status });
    patch("goals", (list) =>
      list.map((item) => (item.id === goal.id ? { ...item, current_value: clamped, status } : item))
    );
    if (status === "done" && goal.status !== "done") {
      playSound("celebrate");
      celebrate();
    } else {
      playSound("tap");
    }
  };

  const deleteGoal = async (goal) => {
    await base44.entities.Goal.delete(goal.id);
    patch("goals", (list) => list.filter((item) => item.id !== goal.id));
  };

  const addHabit = async (habit) => {
    const created = await base44.entities.Habit.create({ checkins: [], ...habit });
    patch("habits", (list) => [created, ...list]);
    playSound("add");
  };

  const toggleHabitDay = async (habit, day = dayKey()) => {
    const checkins = habit.checkins || [];
    const next = checkins.includes(day) ? checkins.filter((d) => d !== day) : [...checkins, day];
    await base44.entities.Habit.update(habit.id, { checkins: next });
    patch("habits", (list) => list.map((item) => (item.id === habit.id ? { ...item, checkins: next } : item)));
  };

  const deleteHabit = async (habit) => {
    await base44.entities.Habit.delete(habit.id);
    patch("habits", (list) => list.filter((item) => item.id !== habit.id));
  };

  const addLog = async (entry) => {
    const created = await base44.entities.LogEntry.create({ entry_date: dayKey(), ...entry });
    patch("logs", (list) => [created, ...list]);
  };

  const deleteLog = async (entry) => {
    await base44.entities.LogEntry.delete(entry.id);
    patch("logs", (list) => list.filter((item) => item.id !== entry.id));
  };

  return {
    ...data,
    reload,
    addTask,
    toggleTask,
    deleteTask,
    addGoal,
    setGoalValue,
    deleteGoal,
    addHabit,
    toggleHabitDay,
    deleteHabit,
    addLog,
    deleteLog,
  };
}