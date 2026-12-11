import { useMemo } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Flame } from "lucide-react";
import { useAuth } from "@/lib/AuthContext";
import { useAreas } from "@/lib/AreasContext";
import { bestStreak, dayKey, goalPercent, streak, todayLabel } from "@/lib/habits";
import { useLifeData } from "@/lib/useLifeData";
import CategoryCard from "@/components/CategoryCard";
import TodayTasks from "@/components/dashboard/TodayTasks";
import HabitStrip from "@/components/dashboard/HabitStrip";
import GoalsInMotion from "@/components/dashboard/GoalsInMotion";
import DayBudget from "@/components/dashboard/DayBudget";
import NewAreaDialog from "@/components/areas/NewAreaDialog";

export const Route = createFileRoute("/_authed/")({
  component: DashboardPage,
});

function DashboardPage() {
  const { user } = useAuth();
  const life = useLifeData();
  const { areas, loading: areasLoading } = useAreas();

  const firstName = (user?.full_name || "friend").split(" ")[0];

  const statsByCategory = useMemo(() => {
    return areas.reduce((acc, category) => {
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
  }, [areas, life.tasks, life.habits, life.goals]);

  const openToday = life.tasks.filter((t) => t.status !== "done").length;
  const streakDays = bestStreak(life.habits);
  const habitsDoneToday = life.habits.filter((h) => (h.checkins || []).includes(dayKey())).length;

  if (life.loading || areasLoading) {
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
              : `${openToday} things to move today across your ${areas.length} areas.`}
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
        {areas.map((area, index) => (
          <div key={area.key} className="pop-in" style={{ animationDelay: `${index * 60}ms` }}>
            <CategoryCard category={area} {...statsByCategory[area.key]} />
          </div>
        ))}
        <div className="pop-in">
          <NewAreaDialog />
        </div>
      </section>

      <DayBudget />

      <section className="grid items-stretch gap-4 lg:grid-cols-5">
        <div className="min-w-0 lg:col-span-3">
          <TodayTasks
            tasks={life.tasks}
            onToggle={life.toggleTask}
            onAdd={life.addTask}
            onDelete={life.deleteTask}
          />
        </div>
        <div className="min-w-0 lg:col-span-2">
          <HabitStrip habits={life.habits} onToggleDay={life.toggleHabitDay} />
        </div>
      </section>

      <GoalsInMotion goals={life.goals} />
    </div>
  );
}