import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { base44 } from "@/api/base44Client";
import { dayKey } from "@/lib/habits";
import { burst } from "@/lib/celebrate";
import { playSound } from "@/lib/sounds";

const DraftContext = createContext(null);

const clean = ({ id, created_date, updated_date, created_by_id, __draft, ...rest }) => rest;

/**
 * Holds dashboard edits in memory so the Save button can commit them all at once.
 * Leaving the dashboard commits whatever is still pending, so nothing is lost.
 */
export function DraftProvider({ tasks = [], habits = [], areas = [], reload, reloadAreas, children }) {
  const [newTasks, setNewTasks] = useState([]);
  const [taskEdits, setTaskEdits] = useState({});
  const [taskRemovals, setTaskRemovals] = useState([]);
  const [habitEdits, setHabitEdits] = useState({});
  const [hourEdits, setHourEdits] = useState({});
  const [saving, setSaving] = useState(false);

  const draftTasks = useMemo(() => {
    const kept = tasks
      .filter((task) => !taskRemovals.includes(task.id))
      .map((task) => (taskEdits[task.id] ? { ...task, ...taskEdits[task.id] } : task));
    return [...newTasks, ...kept];
  }, [tasks, taskEdits, taskRemovals, newTasks]);

  const draftHabits = useMemo(
    () => habits.map((habit) => (habitEdits[habit.id] ? { ...habit, checkins: habitEdits[habit.id] } : habit)),
    [habits, habitEdits]
  );

  const draftAreas = useMemo(
    () => areas.map((area) => (hourEdits[area.id] != null ? { ...area, hours: hourEdits[area.id] } : area)),
    [areas, hourEdits]
  );

  const pending =
    newTasks.length +
    Object.keys(taskEdits).length +
    taskRemovals.length +
    Object.keys(habitEdits).length +
    Object.keys(hourEdits).length;

  const addTask = useCallback(({ title, category, priority = "medium" }) => {
    setNewTasks((prev) => [
      ...prev,
      { id: `draft-${Date.now()}-${prev.length}`, title, category, priority, status: "todo", __draft: true },
    ]);
    playSound("add");
  }, []);

  const toggleTask = useCallback((task) => {
    const status = task.status === "done" ? "todo" : "done";
    if (status === "done") {
      playSound("complete");
      burst();
    }
    if (task.__draft) {
      setNewTasks((prev) => prev.map((item) => (item.id === task.id ? { ...item, status } : item)));
      return;
    }
    setTaskEdits((prev) => ({ ...prev, [task.id]: { ...(prev[task.id] || {}), status } }));
  }, []);

  const deleteTask = useCallback((task) => {
    if (task.__draft) {
      setNewTasks((prev) => prev.filter((item) => item.id !== task.id));
      return;
    }
    setTaskRemovals((prev) => [...prev, task.id]);
    setTaskEdits((prev) => {
      const next = { ...prev };
      delete next[task.id];
      return next;
    });
  }, []);

  const toggleHabitDay = useCallback(
    (habit, day = dayKey()) => {
      const current = habitEdits[habit.id] ?? habit.checkins ?? [];
      const checkins = current.includes(day) ? current.filter((d) => d !== day) : [...current, day];
      setHabitEdits((prev) => ({ ...prev, [habit.id]: checkins }));
    },
    [habitEdits]
  );

  const setHours = useCallback((area, hours) => {
    const next = Math.max(0, Math.min(24, Math.round(Number(hours) * 2) / 2));
    setHourEdits((prev) => ({ ...prev, [area.id]: next }));
  }, []);

  const discard = useCallback(() => {
    setNewTasks([]);
    setTaskEdits({});
    setTaskRemovals([]);
    setHabitEdits({});
    setHourEdits({});
  }, []);

  const latest = useRef({});
  latest.current = { newTasks, taskEdits, taskRemovals, habitEdits, hourEdits };

  const commit = useCallback(async () => {
    const snapshot = latest.current;
    const jobs = [];
    if (snapshot.newTasks.length) jobs.push(base44.entities.Task.bulkCreate(snapshot.newTasks.map(clean)));
    Object.entries(snapshot.taskEdits).forEach(([id, patch]) => jobs.push(base44.entities.Task.update(id, patch)));
    if (snapshot.taskRemovals.length) jobs.push(base44.entities.Task.deleteMany({ id: { $in: snapshot.taskRemovals } }));
    Object.entries(snapshot.habitEdits).forEach(([id, checkins]) =>
      jobs.push(base44.entities.Habit.update(id, { checkins }))
    );
    Object.entries(snapshot.hourEdits).forEach(([id, hours]) => jobs.push(base44.entities.Area.update(id, { hours })));
    if (!jobs.length) return;
    await Promise.all(jobs);
  }, []);

  const save = useCallback(async () => {
    if (!pending || saving) return;
    setSaving(true);
    try {
      await commit();
      discard();
      await Promise.all([reload?.(), reloadAreas?.()]);
    } finally {
      setSaving(false);
    }
  }, [commit, discard, pending, reload, reloadAreas, saving]);

  useEffect(
    () => () => {
      const snapshot = latest.current;
      const hasChanges =
        snapshot.newTasks.length > 0 ||
        Object.keys(snapshot.taskEdits).length > 0 ||
        snapshot.taskRemovals.length > 0 ||
        Object.keys(snapshot.habitEdits).length > 0 ||
        Object.keys(snapshot.hourEdits).length > 0;
      if (hasChanges) commit().catch(() => {});
    },
    [commit]
  );

  const value = useMemo(
    () => ({
      tasks: draftTasks,
      habits: draftHabits,
      areas: draftAreas,
      addTask,
      toggleTask,
      deleteTask,
      toggleHabitDay,
      setHours,
      pending,
      saving,
      save,
      discard,
    }),
    [draftTasks, draftHabits, draftAreas, addTask, toggleTask, deleteTask, toggleHabitDay, setHours, pending, saving, save, discard]
  );

  return <DraftContext.Provider value={value}>{children}</DraftContext.Provider>;
}

export function useDrafts() {
  const context = useContext(DraftContext);
  if (!context) throw new Error("useDrafts must be used inside DraftProvider");
  return context;
}