import { useCallback, useEffect, useState } from "react";
import { base44 } from "@/api/base44Client";
import { dayKey } from "@/lib/habits";
import { burst, celebrate } from "@/lib/celebrate";
import { playSound } from "@/lib/sounds";

const items = (page) => (Array.isArray(page) ? page : page?.items ?? []);

export function useLifeData() {
  const [data, setData] = useState({ tasks: [], goals: [], habits: [], logs: [], loading: true });

  const reload = useCallback(async () => {
    const [tasks, goals, habits, logs] = await Promise.all([
      base44.entities.Task.list("-created_date", 300),
      base44.entities.Goal.list("-created_date", 200),
      base44.entities.Habit.list("-created_date", 200),
      base44.entities.LogEntry.list("-entry_date", 200),
    ]);
    setData({
      tasks: items(tasks),
      goals: items(goals),
      habits: items(habits),
      logs: items(logs),
      loading: false,
    });
  }, []);

  useEffect(() => {
    reload();
  }, [reload]);

  // Edits patch the list in memory instead of re-reading every entity,
  // which keeps us far away from the entity_list rate limit.
  const patch = useCallback((key, updater) => {
    setData((prev) => ({ ...prev, [key]: updater(prev[key]) }));
  }, []);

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