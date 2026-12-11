import { useState } from "react";
import { Flame, Plus, Trash2 } from "lucide-react";
import { dayKey, doneOn, lastNDays, streak, weekdayLetter } from "@/lib/habits";
import { cn } from "@/lib/utils";

export default function HabitSection({ category, habits = [], onAdd, onToggleDay, onDelete }) {
  const [draft, setDraft] = useState("");
  const days = lastNDays(7);
  const today = dayKey();

  const submit = (event) => {
    event.preventDefault();
    const name = draft.trim();
    if (!name) return;
    onAdd({ name, category: category.key });
    setDraft("");
  };

  return (
    <div className="space-y-4">
      <form onSubmit={submit} className="flex items-center gap-2">
        <input
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          placeholder="Add a habit to repeat…"
          className="h-11 min-w-[180px] flex-1 rounded-2xl border-2 border-border bg-white px-4 text-sm font-semibold outline-none transition-colors placeholder:font-medium placeholder:text-muted-foreground focus:border-primary"
        />
        <button
          type="submit"
          className="flex h-11 w-11 items-center justify-center rounded-2xl text-white shadow-lg transition-transform hover:scale-105 active:scale-95"
          style={{ backgroundColor: category.color }}
          aria-label="Add habit"
        >
          <Plus className="h-5 w-5" strokeWidth={3} />
        </button>
      </form>

      {habits.length === 0 ? (
        <p className="rounded-3xl border-2 border-dashed border-border p-8 text-center text-sm font-semibold text-muted-foreground">
          No habits yet. Start with one you can do today.
        </p>
      ) : (
        <ul className="space-y-2">
          {habits.map((habit) => (
            <li
              key={habit.id}
              className="group flex flex-wrap items-center gap-3 rounded-2xl border-2 border-border/70 bg-white px-4 py-3"
            >
              <div className="min-w-[140px] flex-1">
                <p className="text-sm font-extrabold leading-snug">{habit.name}</p>
                <span
                  className="chip mt-1.5"
                  style={{ backgroundColor: category.soft, color: category.ink }}
                >
                  <Flame className="h-3 w-3" strokeWidth={2.8} />
                  {streak(habit)} day streak
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                {days.map((day) => {
                  const active = doneOn(habit, day);
                  return (
                    <button
                      key={day}
                      type="button"
                      onClick={() => onToggleDay(habit, day)}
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
              <button
                type="button"
                onClick={() => onDelete(habit)}
                aria-label="Delete habit"
                className="text-muted-foreground opacity-0 transition-opacity hover:text-destructive group-hover:opacity-100"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}