import { Clock, Minus, Plus } from "lucide-react";
import { useDrafts } from "@/lib/DraftContext";

const STEP = 0.5;

const formatHours = (value) => `${Number(value).toFixed(Number(value) % 1 === 0 ? 0 : 1)}h`;

export default function DayBudget() {
  const { areas, setHours } = useDrafts();

  const planned = areas.reduce((sum, area) => sum + (Number(area.hours) || 0), 0);
  const left = 24 - planned;
  const largest = Math.max(1, ...areas.map((area) => Number(area.hours) || 0));

  return (
    <section className="bubbly-card p-5 md:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="flex items-center gap-2 font-heading text-xl font-extrabold">
          <Clock className="h-5 w-5 text-primary" strokeWidth={2.6} />
          Your 24 hours
        </h2>
        <span className="chip bg-secondary text-secondary-foreground">{formatHours(planned)} planned</span>
      </div>

      <div className="mt-4 flex h-4 w-full overflow-hidden rounded-full bg-muted">
        {areas
          .filter((area) => Number(area.hours) > 0)
          .map((area) => (
            <div
              key={area.key}
              className="h-full transition-all duration-500"
              style={{ width: `${((Number(area.hours) || 0) / 24) * 100}%`, backgroundColor: area.color }}
              title={`${area.label} · ${formatHours(area.hours)}`}
            />
          ))}
      </div>
      <p className="mt-2 text-[12px] font-bold text-muted-foreground">
        {left > 0
          ? `${formatHours(left)} of the day still unplanned.`
          : left === 0
            ? "The whole day is planned."
            : `${formatHours(Math.abs(left))} over a 24 hour day.`}
      </p>

      <ul className="mt-4 grid gap-2 sm:grid-cols-2">
        {areas.map((area) => {
          const Icon = area.icon;
          const hours = Number(area.hours) || 0;
          return (
            <li key={area.key} className="flex min-w-0 items-center gap-2 rounded-2xl bg-white/70 px-3 py-2">
              <span
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl text-white"
                style={{ backgroundColor: area.color }}
              >
                <Icon className="h-4 w-4" strokeWidth={2.6} />
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-bold leading-tight">{area.label}</p>
                <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-muted">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{ width: `${(hours / largest) * 100}%`, backgroundColor: area.color }}
                  />
                </div>
              </div>
              <span
                className="w-10 shrink-0 text-right font-heading text-sm font-extrabold"
                style={{ color: area.ink }}
              >
                {formatHours(hours)}
              </span>
              <div className="flex shrink-0 items-center gap-1">
                <button
                  type="button"
                  onClick={() => setHours(area, hours - STEP)}
                  aria-label={`Remove half an hour from ${area.label}`}
                  className="flex h-7 w-7 items-center justify-center rounded-lg border-2 border-border text-muted-foreground transition-colors hover:border-primary hover:text-primary"
                >
                  <Minus className="h-3.5 w-3.5" strokeWidth={3} />
                </button>
                <button
                  type="button"
                  onClick={() => setHours(area, hours + STEP)}
                  aria-label={`Add half an hour to ${area.label}`}
                  className="flex h-7 w-7 items-center justify-center rounded-lg text-white transition-transform hover:scale-105"
                  style={{ backgroundColor: area.color }}
                >
                  <Plus className="h-3.5 w-3.5" strokeWidth={3} />
                </button>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}