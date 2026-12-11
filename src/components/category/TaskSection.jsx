import { useState } from "react";
import { Plus, Trash2, Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { shortDate, isPast } from "@/lib/dates";

const priorityStyle = {
  high: { label: "High", bg: "#FFE3E3", color: "#B42318" },
  medium: { label: "Medium", bg: "#FFF3D6", color: "#955200" },
  low: { label: "Low", bg: "#E4F8EF", color: "#046B52" },
};

export default function TaskSection({ category, tasks = [], onAdd, onToggle, onDelete }) {
  const [draft, setDraft] = useState("");
  const [priority, setPriority] = useState("medium");
  const [due, setDue] = useState("");

  const submit = (event) => {
    event.preventDefault();
    const title = draft.trim();
    if (!title) return;
    onAdd({ title, category: category.key, priority, due_date: due || undefined });
    setDraft("");
    setDue("");
  };

  const sorted = [...tasks].sort((a, b) => (a.status === "done") - (b.status === "done"));

  return (
    <div className="space-y-4">
      <form onSubmit={submit} className="flex flex-wrap items-center gap-2">
        <input
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          placeholder={`Add a ${category.label.toLowerCase()} task…`}
          className="h-11 min-w-[180px] flex-1 rounded-2xl border-2 border-border bg-white px-4 text-sm font-semibold outline-none transition-colors placeholder:font-medium placeholder:text-muted-foreground focus:border-primary"
        />
        <select
          value={priority}
          onChange={(event) => setPriority(event.target.value)}
          className="h-11 rounded-2xl border-2 border-border bg-white px-3 text-sm font-bold outline-none focus:border-primary"
        >
          <option value="high">High</option>
          <option value="medium">Medium</option>
          <option value="low">Low</option>
        </select>
        <input
          type="date"
          value={due}
          onChange={(event) => setDue(event.target.value)}
          aria-label="Due date"
          className="h-11 rounded-2xl border-2 border-border bg-white px-3 text-sm font-bold text-muted-foreground outline-none transition-colors focus:border-primary"
        />
        <button
          type="submit"
          className="flex h-11 w-11 items-center justify-center rounded-2xl text-white shadow-lg transition-transform hover:scale-105 active:scale-95"
          style={{ backgroundColor: category.color, boxShadow: `0 14px 24px -16px ${category.color}` }}
          aria-label="Add task"
        >
          <Plus className="h-5 w-5" strokeWidth={3} />
        </button>
      </form>

      {sorted.length === 0 ? (
        <p className="rounded-3xl border-2 border-dashed border-border p-8 text-center text-sm font-semibold text-muted-foreground">
          No tasks here yet.
        </p>
      ) : (
        <ul className="space-y-2">
          {sorted.map((task) => {
            const done = task.status === "done";
            const p = priorityStyle[task.priority] || priorityStyle.medium;
            return (
              <li
                key={task.id}
                className="group flex items-center gap-3 rounded-2xl border-2 border-border/70 bg-white px-4 py-3"
              >
                <button
                  type="button"
                  onClick={() => onToggle(task)}
                  aria-label={done ? "Mark as not done" : "Mark as done"}
                  className={cn(
                    "flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 transition-all",
                    done ? "border-transparent text-white" : "border-border hover:scale-110"
                  )}
                  style={done ? { backgroundColor: category.color } : undefined}
                >
                  {done && <Check className="h-3.5 w-3.5" strokeWidth={3.5} />}
                </button>
                <span
                  className={cn(
                    "flex-1 text-sm font-bold leading-snug",
                    done && "text-muted-foreground line-through"
                  )}
                >
                  {task.title}
                </span>
                {task.due_date && (
                  <span
                    className={cn(
                      "chip shrink-0",
                      isPast(task.due_date) && !done ? "bg-[#FFE4EA] text-[#8A1230]" : "bg-secondary text-secondary-foreground"
                    )}
                  >
                    {shortDate(task.due_date)}
                  </span>
                )}
                <span className="chip shrink-0" style={{ backgroundColor: p.bg, color: p.color }}>
                  {p.label}
                </span>
                <button
                  type="button"
                  onClick={() => onDelete(task)}
                  aria-label="Delete task"
                  className="shrink-0 text-muted-foreground opacity-0 transition-opacity hover:text-destructive group-hover:opacity-100"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}