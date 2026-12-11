import { createFileRoute } from "@tanstack/react-router";
import { useAreas } from "@/lib/AreasContext";
import { useLifeData } from "@/lib/useLifeData";
import AreaStatsChart from "@/components/stats/AreaStatsChart";
import GoalProgressChart from "@/components/stats/GoalProgressChart";

export const Route = createFileRoute("/_authed/stats")({
  head: () => ({ meta: [{ title: "Stats — Orbit" }] }),
  component: StatsPage,
});

function StatsPage() {
  const { areas, loading: areasLoading } = useAreas();
  const life = useLifeData();

  if (life.loading || areasLoading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="flex items-center gap-3 rounded-3xl bg-white/80 px-6 py-4 shadow-lg">
          <span className="h-3 w-3 animate-bounce rounded-full bg-[#00A6FB] [animation-delay:-0.2s]" />
          <span className="h-3 w-3 animate-bounce rounded-full bg-[#00D4FF] [animation-delay:-0.1s]" />
          <span className="h-3 w-3 animate-bounce rounded-full bg-[#7BE495]" />
          <span className="ml-1 font-heading text-sm font-extrabold">Crunching your numbers</span>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <header className="pop-in">
        <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-muted-foreground">
          Your numbers
        </p>
        <h1 className="mt-1 font-heading text-4xl font-extrabold leading-none md:text-5xl">Stats</h1>
        <p className="mt-2 max-w-md text-sm font-semibold text-muted-foreground">
          How each area is moving, and how far your goals have come.
        </p>
      </header>

      <AreaStatsChart areas={areas} tasks={life.tasks} habits={life.habits} />

      <GoalProgressChart goals={life.goals} />
    </div>
  );
}