import { createFileRoute } from "@tanstack/react-router";
import { useAreas } from "@/lib/AreasContext";
import { useLifeData } from "@/lib/useLifeData";
import { DraftProvider } from "@/lib/DraftContext";
import DashboardContent from "@/components/dashboard/DashboardContent";

export const Route = createFileRoute("/_authed/")({
  component: DashboardPage,
});

function DashboardPage() {
  const life = useLifeData();
  const { areas, loading: areasLoading, reload: reloadAreas } = useAreas();

  if (life.loading || areasLoading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="flex items-center gap-3 rounded-3xl bg-white/80 px-6 py-4 shadow-lg">
          <span className="h-3 w-3 animate-bounce rounded-full bg-[#00A6FB] [animation-delay:-0.2s]" />
          <span className="h-3 w-3 animate-bounce rounded-full bg-[#00D4FF] [animation-delay:-0.1s]" />
          <span className="h-3 w-3 animate-bounce rounded-full bg-[#7BE495]" />
          <span className="ml-1 font-heading text-sm font-extrabold">Loading your orbit</span>
        </div>
      </div>
    );
  }

  return (
    <DraftProvider
      tasks={life.tasks}
      habits={life.habits}
      areas={areas}
      reload={life.reload}
      reloadAreas={reloadAreas}
    >
      <DashboardContent goals={life.goals} />
    </DraftProvider>
  );
}