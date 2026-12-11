import { useCallback, useEffect, useState } from "react";
import { base44 } from "@/api/base44Client";
import { dayKey } from "@/lib/habits";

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

  const addTask = async ({ title, category = "life", priority = "medium" }) => {
    await base44.entities.Task.create({ title, category, priority, status: "todo" });
    await reload();
  };

  const toggleTask = async (task) => {
    await base44.entities.Task.update(task.id, { status: task.status === "done" ? "todo" : "done" });
    await reload();
  };

  const deleteTask = async (task) => {
    await base44.entities.Task.delete(task.id);
    await reload();
  };

  const addGoal = async (goal) => {
    await base44.entities.Goal.create({ current_value: 0, status: "active", ...goal });
    await reload();
  };

  const setGoalValue = async (goal, value) => {
    const clamped = Math.max(0, value);
    await base44.entities.Goal.update(goal.id, {
      current_value: clamped,
      status: clamped >= Number(goal.target_value) ? "done" : "active",
    });
    await reload();
  };

  const deleteGoal = async (goal) => {
    await base44.entities.Goal.delete(goal.id);
    await reload();
  };

  const addHabit = async (habit) => {
    await base44.entities.Habit.create({ checkins: [], ...habit });
    await reload();
  };

  const toggleHabitDay = async (habit, day = dayKey()) => {
    const checkins = habit.checkins || [];
    const next = checkins.includes(day) ? checkins.filter((d) => d !== day) : [...checkins, day];
    await base44.entities.Habit.update(habit.id, { checkins: next });
    await reload();
  };

  const deleteHabit = async (habit) => {
    await base44.entities.Habit.delete(habit.id);
    await reload();
  };

  const addLog = async (entry) => {
    await base44.entities.LogEntry.create({ entry_date: dayKey(), ...entry });
    await reload();
  };

  const deleteLog = async (entry) => {
    await base44.entities.LogEntry.delete(entry.id);
    await reload();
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