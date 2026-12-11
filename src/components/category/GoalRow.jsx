import { goalPercent } from "@/lib/habits";
import { shortDate } from "@/lib/dates";
import { Minus, Plus, Trash2 } from "lucide-react";
import { useAreas } from "@/lib/AreasContext";

export default function GoalRow({ goal, onSetValue, onDelete, showCategory = false }) {
  const { get } = useAreas();
  const category = get(goal.category);
  const pct = goalPercent(goal);
  const step = Number(goal.target_value) >= 50 ? 5 : 1;

  return (
    <li className="rounded-2xl border-2 border-border/70 bg-white p-4">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-sm font-extrabold leading-snug">{goal.title}</p>
          <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
            {showCategory && (
              <span className="chip" style={{ backgroundColor: category.soft, color: category.ink }}>
                {category.label}
              </span>
            )}
            {goal.due_date && (
              <span className="chip bg-secondary text-secondary-foreground">
                Due {shortDate(goal.due_date)}
              </span>
            )}
          </div>
        </div>
        <div className="flex shrink-0 items-center gap-1">
          <button
            type="button"
            onClick={() => onSetValue(goal, Number(goal.current_value) - step)}
            aria-label="Decrease progress"
            className="flex h-8 w-8 items-center justify-center rounded-xl border-2 border-border text-muted-foreground transition-colors hover:border-primary hover:text-primary"
          >
            <Minus className="h-4 w-4" strokeWidth={3} />
          </button>
          <button
            type="button"
            onClick={() => onSetValue(goal, Number(goal.current_value) + step)}
            aria-label="Increase progress"
            className="flex h-8 w-8 items-center justify-center rounded-xl text-white transition-transform hover:scale-105"
            style={{ backgroundColor: category.color }}
          >
            <Plus className="h-4 w-4" strokeWidth={3} />
          </button>
          <button
            type="button"
            onClick={() => onDelete(goal)}
            aria-label="Delete goal"
            className="ml-1 text-muted-foreground transition-colors hover:text-destructive"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-muted">
        <div
          className="h-full rounded-full transition-all duration-700"
          style={{ width: `${pct}%`, backgroundColor: category.color }}
        />
      </div>
      <div className="mt-2 flex items-center justify-between text-[11px] font-bold text-muted-foreground">
        <span>
          {Number(goal.current_value)} / {Number(goal.target_value)} {goal.unit || ""}
        </span>
        <span style={{ color: category.ink }}>{pct}%</span>
      </div>
    </li>
  );
}