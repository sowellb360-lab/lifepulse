import { Flame } from "lucide-react";
import { dayKey, doneOn, lastNDays, streak, weekdayLetter } from "@/lib/habits";
import { useAreas } from "@/lib/AreasContext";
import { cn } from "@/lib/utils";

export default function HabitStrip({ habits = [], onToggleDay }) {
  const { get } = useAreas();
  const days = lastNDays(7);
  const today = dayKey();

  return (
    <section className="bubbly-card p-5 md:p-6">
      <div className="flex items-center justify-between">
        <h2 className="font-heading text-xl font-extrabold">Habits</h2>
        <span className="chip bg-accent text-accent-foreground">last 7 days</span>
      </div>

      {habits.length === 0 ? (
        <p className="mt-4 rounded-2xl border-2 border-dashed border-border p-5 text-center text-sm font-semibold text-muted-foreground">
          No habits yet. Pick one small thing to repeat.
        </p>
      ) : (
        <ul className="mt-4 space-y-3">
          {habits.map((habit) => {
            const category = get(habit.category);
            const current = streak(habit);
            return (
              <li key={habit.id} className="rounded-2xl bg-white/70 p-3">
                <div className="flex items-center justify-between gap-2">
                  <p className="truncate text-sm font-bold">{habit.name}</p>
                  <span
                    className="chip shrink-0"
                    style={{ backgroundColor: category.soft, color: category.ink }}
                  >
                    <Flame className="h-3 w-3" strokeWidth={2.6} />
                    {current}
                  </span>
                </div>
                <div className="mt-2 flex items-center justify-between gap-1">
                  {days.map((day) => {
                    const active = doneOn(habit, day);
                    return (
                      <button
                        key={day}
                        type="button"
                        onClick={() => onToggleDay?.(habit, day)}
                        title={`${weekdayLetter(day)} ${day}`}
                        className={cn(
                          "flex h-8 w-8 items-center justify-center rounded-full text-[11px] font-extrabold transition-all hover:scale-110",
                          active ? "text-white" : "bg-muted text-muted-foreground",
                          day === today && !active && "ring-2 ring-primary/40"
                        )}
                        style={active ? { backgroundColor: category.color } : undefined}
                      >
                        {weekdayLetter(day)}
                      </button>
                    );
                  })}
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}