import { Link } from "@tanstack/react-router";
import { useAreas } from "@/lib/AreasContext";
import { goalPercent } from "@/lib/habits";

export default function GoalsInMotion({ goals = [] }) {
  const { get } = useAreas();
  return (
    <section className="bubbly-card p-5 md:p-6">
      <div className="flex items-center justify-between">
        <h2 className="font-heading text-xl font-extrabold">Goals in motion</h2>
        <span className="chip bg-secondary text-secondary-foreground">{goals.length} active</span>
      </div>

      {goals.length === 0 ? (
        <p className="mt-4 rounded-2xl border-2 border-dashed border-border p-5 text-center text-sm font-semibold text-muted-foreground">
          No goals yet. Add one and watch the bar fill up.
        </p>
      ) : (
        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
          {goals.map((goal) => {
            const category = get(goal.category);
            const pct = goalPercent(goal);
            return (
              <li key={goal.id} className="rounded-2xl bg-white/70 p-3.5">
                <div className="flex items-start justify-between gap-2">
                  <p className="min-w-0 text-sm font-bold leading-snug">{goal.title}</p>
                  <span
                    className="chip max-w-[45%] shrink-0 truncate"
                    style={{ backgroundColor: category.soft, color: category.ink }}
                  >
                    {category.label}
                  </span>
                </div>
                <div className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-muted">
                  <div
                    className="h-full rounded-full transition-all duration-700"
                    style={{ width: `${pct}%`, backgroundColor: category.color }}
                  />
                </div>
                <div className="mt-2 flex items-center justify-between text-[11px] font-bold text-muted-foreground">
                  <span>
                    {goal.current_value} / {goal.target_value} {goal.unit}
                  </span>
                  <span style={{ color: category.ink }}>{pct}%</span>
                </div>
              </li>
            );
          })}
        </ul>
      )}

      <Link
        to="/goals"
        className="mt-4 inline-flex items-center gap-1 text-xs font-extrabold uppercase tracking-wide text-primary hover:underline"
      >
        All goals →
      </Link>
    </section>
  );
}