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
import AreaIcon from "@/components/AreaIcon";
import { usePreferences } from "@/lib/PreferencesContext";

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
  const { dark } = usePreferences();
  const ink = dark ? "#EAF7FF" : category?.ink;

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
      <header className="pop-in relative overflow-hidden rounded-[32px] border-2 border-white/85 bg-white/55 p-6 shadow-[0_26px_50px_-28px_rgba(3,88,150,0.5)] backdrop-blur-xl md:p-8">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background: dark
              ? `linear-gradient(135deg, ${category.color}55 0%, ${category.color}22 52%, ${category.color}44 100%)`
              : `linear-gradient(135deg, ${category.soft}dd 0%, #ffffffaa 52%, ${category.soft}cc 100%)`,
          }}
        />
        <div
          className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full opacity-30 blur-3xl"
          style={{ backgroundColor: category.color }}
        />
        <span className="aero-bubble float-slow pointer-events-none absolute -right-6 top-5 h-24 w-24 opacity-80" />
        <span className="aero-bubble float-slow pointer-events-none absolute -bottom-10 right-24 h-16 w-16 opacity-70 [animation-delay:-3s]" />
        <span className="aero-bubble float-slow pointer-events-none absolute -top-8 left-1/3 h-12 w-12 opacity-60 [animation-delay:-5s]" />
        <span className="aero-bubble float-slow pointer-events-none absolute bottom-3 left-6 h-8 w-8 opacity-70 [animation-delay:-7s]" />
        <div className="relative flex flex-wrap items-start justify-between gap-5">
          <div className="flex items-start gap-4">
            <AreaIcon area={category} size="xl" className="float-slow" />
            <div>
              <h1
                className="font-heading text-3xl font-extrabold leading-none md:text-4xl"
                style={{ color: ink }}
              >
                {category.label}
              </h1>
              {category.blurb && (
                <p className="mt-1.5 text-sm font-semibold" style={{ color: ink, opacity: 0.75 }}>
                  {category.blurb}
                </p>
              )}
              <span
                className="chip mt-2"
                style={{ backgroundColor: dark ? "rgba(255,255,255,0.12)" : "#fff", color: ink }}
              >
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
              <div
                key={stat.label}
                className="rounded-2xl border border-white/80 bg-white/65 px-3 py-2 text-center shadow-sm backdrop-blur-sm"
              >
                <p className="font-heading text-xl font-extrabold leading-none" style={{ color: ink }}>
                  {stat.value}
                </p>
                <p className="mt-1 text-[10px] font-extrabold uppercase tracking-wider" style={{ color: ink, opacity: 0.6 }}>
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
                  : {
                      backgroundColor: dark ? "hsl(var(--card))" : "#fff",
                      borderColor: "hsl(var(--border))",
                      color: dark ? "hsl(var(--muted-foreground))" : "#6b6480",
                    }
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