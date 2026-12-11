import { useState } from "react";
import { Check, Plus, Trash2, Sparkles } from "lucide-react";
import { useAreas } from "@/lib/AreasContext";
import CategorySelect from "@/components/CategorySelect";
import { cn } from "@/lib/utils";

export default function TodayTasks({ tasks = [], onToggle, onAdd, onDelete }) {
  const { areas, get } = useAreas();
  const [draft, setDraft] = useState("");
  const [category, setCategory] = useState("");

  const submit = (event) => {
    event.preventDefault();
    const title = draft.trim();
    if (!title) return;
    onAdd?.({ title, category: category || areas[0]?.key });
    setDraft("");
  };

  const open = tasks.filter((t) => t.status !== "done");
  const done = tasks.filter((t) => t.status === "done").slice(0, 3);
  const visible = [...open, ...done];

  return (
    <section className="bubbly-card flex h-full flex-col p-5 md:p-6">
      <div className="flex items-center justify-between">
        <h2 className="font-heading text-xl font-extrabold">Today</h2>
        <span className="chip bg-secondary text-secondary-foreground">{open.length} left</span>
      </div>

      <ul className="mt-4 flex-1 space-y-2">
        {visible.length === 0 && (
          <li className="rounded-2xl border-2 border-dashed border-border p-6 text-center text-sm font-semibold text-muted-foreground">
            Nothing on the list. Add the first thing below.
          </li>
        )}
        {visible.map((task) => {
          const cat = get(task.category);
          const isDone = task.status === "done";
          return (
            <li
              key={task.id}
              className="group flex items-center gap-3 rounded-2xl bg-white/70 px-3 py-2.5 transition-colors hover:bg-white"
            >
              <button
                type="button"
                onClick={() => onToggle?.(task)}
                aria-label={isDone ? `Mark ${task.title} as not done` : `Mark ${task.title} as done`}
                className={cn(
                  "flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 transition-all",
                  isDone ? "border-transparent text-white" : "border-border hover:scale-110"
                )}
                style={isDone ? { backgroundColor: cat.color } : undefined}
              >
                {isDone && <Check className="h-3.5 w-3.5" strokeWidth={3.5} />}
              </button>
              <span
                className={cn(
                  "min-w-0 flex-1 truncate text-sm font-semibold leading-snug",
                  isDone && "text-muted-foreground line-through"
                )}
              >
                {task.title}
              </span>
              <span
                className="chip max-w-[38%] shrink-0 truncate"
                style={{ backgroundColor: cat.soft, color: cat.ink }}
              >
                {cat.label}
              </span>
              <button
                type="button"
                onClick={() => onDelete?.(task)}
                aria-label={`Delete ${task.title}`}
                className="shrink-0 text-muted-foreground opacity-0 transition-opacity hover:text-destructive group-hover:opacity-100"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </li>
          );
        })}
      </ul>

      <form onSubmit={submit} className="mt-4 flex flex-wrap items-center gap-2">
        <div className="relative min-w-[180px] flex-1">
          <Sparkles className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-primary" />
          <input
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            placeholder="Add something for today…"
            className="h-11 w-full rounded-2xl border-2 border-border bg-white pl-9 pr-3 text-sm font-semibold outline-none transition-colors placeholder:font-medium placeholder:text-muted-foreground focus:border-primary"
          />
        </div>
        <CategorySelect value={category} onChange={setCategory} />
        <button
          type="submit"
          className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary text-white shadow-lg shadow-primary/30 transition-transform hover:scale-105 active:scale-95"
          aria-label="Add task"
        >
          <Plus className="h-5 w-5" strokeWidth={3} />
        </button>
      </form>
    </section>
  );
}