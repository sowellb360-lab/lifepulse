import { useMemo } from "react";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { lastNDays } from "@/lib/habits";

const SERIES = [
  { key: "todo", name: "To do", color: "#8B5CF6" },
  { key: "done", name: "Done", color: "#06B98A" },
  { key: "checkins", name: "Check-ins (7d)", color: "#FF9F1C" },
];

function AreaTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-2xl border-2 border-border bg-white px-3 py-2 shadow-lg">
      <p className="text-xs font-extrabold">{label}</p>
      {payload.map((entry) => (
        <p key={entry.dataKey} className="text-[11px] font-bold" style={{ color: entry.color }}>
          {entry.name}: {entry.value}
        </p>
      ))}
    </div>
  );
}

export default function AreaStatsChart({ areas = [], tasks = [], habits = [] }) {
  const data = useMemo(() => {
    const week = new Set(lastNDays(7));
    return areas.map((area) => {
      const areaTasks = tasks.filter((task) => task.category === area.key);
      const areaHabits = habits.filter((habit) => habit.category === area.key);
      return {
        label: area.label,
        color: area.color,
        todo: areaTasks.filter((task) => task.status !== "done").length,
        done: areaTasks.filter((task) => task.status === "done").length,
        checkins: areaHabits.reduce(
          (total, habit) => total + (habit.checkins || []).filter((day) => week.has(day)).length,
          0
        ),
      };
    });
  }, [areas, tasks, habits]);

  return (
    <section className="bubbly-card p-5 md:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-heading text-xl font-extrabold">Area by area</h2>
          <p className="text-[12px] font-semibold text-muted-foreground">
            Tasks and habit check-ins across your areas.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {SERIES.map((series) => (
            <span key={series.key} className="chip" style={{ backgroundColor: `${series.color}22`, color: series.color }}>
              <span className="h-2 w-2 rounded-full" style={{ backgroundColor: series.color }} />
              {series.name}
            </span>
          ))}
        </div>
      </div>

      {data.length === 0 ? (
        <p className="mt-4 rounded-2xl border-2 border-dashed border-border p-6 text-center text-sm font-semibold text-muted-foreground">
          Add an area to start collecting stats.
        </p>
      ) : (
        <div className="mt-4 h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} margin={{ top: 8, right: 8, left: -18, bottom: 0 }}>
              <CartesianGrid strokeDasharray="4 6" vertical={false} stroke="hsl(var(--border))" />
              <XAxis
                dataKey="label"
                tickLine={false}
                axisLine={false}
                tick={{ fontSize: 12, fontWeight: 700, fill: "hsl(var(--muted-foreground))" }}
              />
              <YAxis
                allowDecimals={false}
                tickLine={false}
                axisLine={false}
                tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }}
              />
              <Tooltip content={<AreaTooltip />} cursor={{ fill: "hsl(var(--muted))", opacity: 0.5 }} />
              {SERIES.map((series) => (
                <Bar key={series.key} dataKey={series.key} name={series.name} fill={series.color} radius={[8, 8, 0, 0]} />
              ))}
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}
    </section>
  );
}