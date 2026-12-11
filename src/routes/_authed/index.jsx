import { useMemo } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Flame, Plus } from "lucide-react";
import { useAuth } from "@/lib/AuthContext";
import { CATEGORIES } from "@/lib/categories";
import { bestStreak, dayKey, goalPercent, streak, todayLabel } from "@/lib/habits";
import { useLifeData } from "@/lib/useLifeData";
import CategoryCard from "@/components/CategoryCard";
import TodayTasks from "@/components/dashboard/TodayTasks";
import HabitStrip from "@/components/dashboard/HabitStrip";
import GoalsInMotion from "@/components/dashboard/GoalsInMotion";

export const Route = createFileRoute("/_authed/")({
  component: DashboardPage,
});

function DashboardPage() {
  const { user } = useAuth();
  const life = useLifeData();

  const firstName = (user?.full_name || "friend").split(" ")[0];

  const statsByCategory = useMemo(() => {
    return CATEGORIES.reduce((acc, category) => {
      const categoryTasks = life.tasks.filter((t) => t.category === category.key);
      const categoryHabits = life.habits.filter((h) => h.category === category.key);
      const categoryGoals = life.goals.filter((g) => g.category === category.key);
      acc[category.key] = {
        openTasks: categoryTasks.filter((t) => t.status !== "done").length,
        doneTasks: categoryTasks.filter((t) => t.status === "done").length,
        streakDays: categoryHabits.reduce((max, h) => Math.max(max, streak(h)), 0),
        goalPct: categoryGoals.length
          ? Math.round(categoryGoals.reduce((sum, g) => sum + goalPercent(g), 0) / categoryGoals.length)
          : 0,
      };
      return acc;
    }, {});
  }, [life.tasks, life.habits, life.goals]);

  const openToday = life.tasks.filter((t) => t.status !== "done").length;
  const streakDays = bestStreak(life.habits);
  const habitsDoneToday = life.habits.filter((h) => (h.checkins || []).includes(dayKey())).length;

  if (life.loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="flex items-center gap-3 rounded-3xl bg-white/80 px-6 py-4 shadow-lg">
          <span className="h-3 w-3 animate-bounce rounded-full bg-primary [animation-delay:-0.2s]" />
          <span className="h-3 w-3 animate-bounce rounded-full bg-[#FF3D77] [animation-delay:-0.1s]" />
          <span className="h-3 w-3 animate-bounce rounded-full bg-[#FF9F1C]" />
          <span className="ml-1 font-heading text-sm font-extrabold">Loading your orbit</span>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <header className="pop-in flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-muted-foreground">
            {todayLabel()}
          </p>
          <h1 className="mt-1 font-heading text-4xl font-extrabold leading-none md:text-5xl">
            Hey {firstName} <span className="align-middle">👋</span>
          </h1>
          <p className="mt-2 max-w-md text-sm font-semibold text-muted-foreground">
            {openToday === 0
              ? "Everything is clear. Enjoy the quiet."
              : `${openToday} things to move today across your five areas.`}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="chip bg-[#FFF1DA] text-[#955200]">
            <Flame className="h-3.5 w-3.5" strokeWidth={2.8} /> {streakDays} day streak
          </span>
          <span className="chip bg-secondary text-secondary-foreground">
            {habitsDoneToday}/{life.habits.length} habits today
          </span>
        </div>
      </header>

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {CATEGORIES.map((category, index) => (
          <div key={category.key} className="pop-in" style={{ animationDelay: `${index * 60}ms` }}>
            <CategoryCard category={category} {...statsByCategory[category.key]} />
          </div>
        ))}
        <div className="bubbly-card pop-in flex flex-col items-start justify-between gap-3 border-dashed p-5">
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-secondary text-primary">
            <Plus className="h-6 w-6" strokeWidth={2.6} />
          </span>
          <div>
            <h3 className="font-heading text-lg font-extrabold leading-tight">Something else?</h3>
            <p className="mt-1 text-[13px] font-medium text-muted-foreground">
              Add anything to your day from the list below.
            </p>
          </div>
        </div>
      </section>

      <section className="grid items-stretch gap-4 lg:grid-cols-5">
        <div className="lg:col-span-3">
          <TodayTasks
            tasks={life.tasks}
            onToggle={life.toggleTask}
            onAdd={life.addTask}
            onDelete={life.deleteTask}
          />
        </div>
        <div className="lg:col-span-2">
          <HabitStrip habits={life.habits} onToggleDay={life.toggleHabitDay} />
        </div>
      </section>

      <GoalsInMotion goals={life.goals} />
    </div>
  );
}