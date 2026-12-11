import { useState } from "react";
import { Plus, Trash2 } from "lucide-react";

export default function LogSection({ category, logs = [], onAdd, onDelete }) {
  const [metric, setMetric] = useState("");
  const [value, setValue] = useState("");
  const [unit, setUnit] = useState("");

  const submit = (event) => {
    event.preventDefault();
    const name = metric.trim();
    if (!name || value === "") return;
    onAdd({ category: category.key, metric: name, value: Number(value), unit: unit.trim() });
    setMetric("");
    setValue("");
    setUnit("");
  };

  const inputClass =
    "h-11 rounded-2xl border-2 border-border bg-white px-3 text-sm font-semibold outline-none transition-colors placeholder:font-medium placeholder:text-muted-foreground focus:border-primary";

  return (
    <div className="space-y-4">
      <form onSubmit={submit} className="flex flex-wrap items-center gap-2">
        <input
          value={metric}
          onChange={(event) => setMetric(event.target.value)}
          placeholder="Log something, e.g. Weight"
          className={`${inputClass} min-w-[160px] flex-1`}
        />
        <input
          value={value}
          onChange={(event) => setValue(event.target.value)}
          placeholder="Value"
          type="number"
          className={`${inputClass} w-24`}
        />
        <input
          value={unit}
          onChange={(event) => setUnit(event.target.value)}
          placeholder="Unit"
          className={`${inputClass} w-24`}
        />
        <button
          type="submit"
          className="flex h-11 w-11 items-center justify-center rounded-2xl text-white shadow-lg transition-transform hover:scale-105 active:scale-95"
          style={{ backgroundColor: category.color }}
          aria-label="Add log entry"
        >
          <Plus className="h-5 w-5" strokeWidth={3} />
        </button>
      </form>

      {logs.length === 0 ? (
        <p className="rounded-3xl border-2 border-dashed border-border p-8 text-center text-sm font-semibold text-muted-foreground">
          Nothing logged yet. Numbers here show your progress over time.
        </p>
      ) : (
        <ul className="space-y-2">
          {logs.map((entry) => (
            <li
              key={entry.id}
              className="group flex items-center gap-3 rounded-2xl border-2 border-border/70 bg-white px-4 py-3"
            >
              <span
                className="chip shrink-0"
                style={{ backgroundColor: category.soft, color: category.ink }}
              >
                {entry.entry_date}
              </span>
              <span className="flex-1 text-sm font-bold">{entry.metric}</span>
              <span className="font-heading text-base font-extrabold" style={{ color: category.ink }}>
                {Number(entry.value)} {entry.unit}
              </span>
              <button
                type="button"
                onClick={() => onDelete(entry)}
                aria-label="Delete log entry"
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