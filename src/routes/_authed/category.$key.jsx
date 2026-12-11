import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Clock } from "lucide-react";
import { useAreas } from "@/lib/AreasContext";
import { dayKey, goalPercent, streak } from "@/lib/habits";
import { useLifeData } from "@/lib/useLifeData";
import TaskSection from "@/components/category/TaskSection";
import GoalSection from "@/components/category/GoalSection";
import HabitSection from "@/components/category/HabitSection";
import LogSection from "@/components/category/LogSection";

export const Route = createFileRoute("/_authed/category/$key")({
  component: CategoryPage,
});

const TABS = [
  { key: "tasks", label: "Tasks" },
  { key: "goals", label: "Goals" },
  { key: "habits", label: "Habits" },
  { key: "log", label: "Log" },
];

function CategoryPage() {
  const { key } = Route.useParams();
  const { areas, loading: areasLoading } = useAreas();
  const category = areas.find((area) => area.key === key);
  const life = useLifeData();
  const [tab, setTab] = useState("tasks");

  if (areasLoading) {
    return (
      <div className="flex min-h-[40vh] items-center justify-center">
        <span className="rounded-3xl bg-white/80 px-6 py-4 font-heading text-sm font-extrabold shadow-lg">
          Loading your areas…
        </span>
      </div>
    );
  }

  if (!category) {
    return (
      <div className="bubbly-card p-10 text-center">
        <h1 className="font-heading text-2xl font-extrabold">That area does not exist</h1>
        <Link to="/" className="mt-3 inline-block text-sm font-extrabold text-primary hover:underline">
          Back to your dashboard
        </Link>
      </div>
    );
  }

  const Icon = category.icon;
  const tasks = life.tasks.filter((t) => t.category === category.key);
  const goals = life.goals.filter((g) => g.category === category.key);
  const habits = life.habits.filter((h) => h.category === category.key);
  const logs = life.logs.filter((l) => l.category === category.key);

  const openTasks = tasks.filter((t) => t.status !== "done").length;
  const habitsToday = habits.filter((h) => (h.checkins || []).includes(dayKey())).length;
  const avgGoal = goals.length
    ? Math.round(goals.reduce((sum, g) => sum + goalPercent(g), 0) / goals.length)
    : 0;
  const bestStreak = habits.reduce((max, h) => Math.max(max, streak(h)), 0);

  return (
    <div className="space-y-6">
      <header
        className="pop-in relative overflow-hidden rounded-[32px] border-2 p-6 md:p-8"
        style={{ backgroundColor: category.soft, borderColor: `${category.color}33` }}
      >
        <div
          className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full opacity-30 blur-3xl"
          style={{ backgroundColor: category.color }}
        />
        <div className="relative flex flex-wrap items-start justify-between gap-5">
          <div className="flex items-start gap-4">
            <span
              className="flex h-14 w-14 items-center justify-center rounded-2xl text-white shadow-lg"
              style={{ backgroundColor: category.color, boxShadow: `0 16px 26px -14px ${category.color}` }}
            >
              <Icon className="h-7 w-7" strokeWidth={2.4} />
            </span>
            <div>
              <h1
                className="font-heading text-3xl font-extrabold leading-none md:text-4xl"
                style={{ color: category.ink }}
              >
                {category.label}
              </h1>
              {category.blurb && (
                <p className="mt-1.5 text-sm font-semibold" style={{ color: category.ink, opacity: 0.75 }}>
                  {category.blurb}
                </p>
              )}
              <span className="chip mt-2" style={{ backgroundColor: "#fff", color: category.ink }}>
                <Clock className="h-3 w-3" strokeWidth={2.8} />
                {Number(category.hours)}h a day
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {[
              { label: "open", value: openTasks },
              { label: "habits today", value: `${habitsToday}/${habits.length}` },
              { label: "goals", value: `${avgGoal}%` },
              { label: "streak", value: bestStreak },
            ].map((stat) => (
              <div key={stat.label} className="rounded-2xl bg-white/80 px-3 py-2 text-center">
                <p className="font-heading text-xl font-extrabold leading-none" style={{ color: category.ink }}>
                  {stat.value}
                </p>
                <p className="mt-1 text-[10px] font-extrabold uppercase tracking-wider" style={{ color: category.ink, opacity: 0.6 }}>
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </header>

      <div className="flex flex-wrap gap-2">
        {TABS.map((item) => {
          const active = tab === item.key;
          return (
            <button
              key={item.key}
              type="button"
              onClick={() => setTab(item.key)}
              className="chip border-2 px-4 py-2 text-[13px] transition-all"
              style={
                active
                  ? { backgroundColor: category.color, borderColor: category.color, color: "#fff" }
                  : { backgroundColor: "#fff", borderColor: "hsl(var(--border))", color: "#6b6480" }
              }
            >
              {item.label}
            </button>
          );
        })}
      </div>

      <div className="bubbly-card p-5 md:p-6">
        {tab === "tasks" && (
          <TaskSection
            category={category}
            tasks={tasks}
            onAdd={life.addTask}
            onToggle={life.toggleTask}
            onDelete={life.deleteTask}
          />
        )}
        {tab === "goals" && (
          <GoalSection
            category={category}
            goals={goals}
            onAdd={life.addGoal}
            onSetValue={life.setGoalValue}
            onDelete={life.deleteGoal}
          />
        )}
        {tab === "habits" && (
          <HabitSection
            category={category}
            habits={habits}
            onAdd={life.addHabit}
            onToggleDay={life.toggleHabitDay}
            onDelete={life.deleteHabit}
          />
        )}
        {tab === "log" && (
          <LogSection category={category} logs={logs} onAdd={life.addLog} onDelete={life.deleteLog} />
        )}
      </div>
    </div>
  );
}