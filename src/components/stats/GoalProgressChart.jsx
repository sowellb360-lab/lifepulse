import { Bar, BarChart, CartesianGrid, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { useAreas } from "@/lib/AreasContext";
import { goalPercent } from "@/lib/habits";

function GoalTooltip({ active, payload }) {
  if (!active || !payload?.length) return null;
  const goal = payload[0].payload;
  return (
    <div className="rounded-2xl border-2 border-border bg-white px-3 py-2 shadow-lg">
      <p className="text-xs font-extrabold">{goal.name}</p>
      <p className="text-[11px] font-bold" style={{ color: goal.color }}>
        {goal.current} / {goal.target} {goal.unit}
      </p>
      <p className="text-[11px] font-semibold text-muted-foreground">{goal.area}</p>
    </div>
  );
}

export default function GoalProgressChart({ goals = [] }) {
  const { get } = useAreas();

  const data = goals
    .map((goal) => {
      const area = get(goal.category);
      return {
        name: goal.title,
        pct: goalPercent(goal),
        color: area.color,
        area: area.label,
        current: Number(goal.current_value) || 0,
        target: Number(goal.target_value) || 0,
        unit: goal.unit || "",
      };
    })
    .sort((a, b) => b.pct - a.pct);

  return (
    <section className="bubbly-card p-5 md:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-heading text-xl font-extrabold">Goal progress</h2>
          <p className="text-[12px] font-semibold text-muted-foreground">
            How close each goal is to its target.
          </p>
        </div>
        <span className="chip bg-secondary text-secondary-foreground">{data.length} goals</span>
      </div>

      {data.length === 0 ? (
        <p className="mt-4 rounded-2xl border-2 border-dashed border-border p-6 text-center text-sm font-semibold text-muted-foreground">
          No goals yet. Add one and its bar shows up here.
        </p>
      ) : (
        <div className="mt-4 w-full" style={{ height: Math.max(200, data.length * 46 + 40) }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} layout="vertical" margin={{ top: 4, right: 28, left: 4, bottom: 4 }}>
              <CartesianGrid strokeDasharray="4 6" horizontal={false} stroke="hsl(var(--border))" />
              <XAxis
                type="number"
                domain={[0, 100]}
                unit="%"
                tickLine={false}
                axisLine={false}
                tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }}
              />
              <YAxis
                type="category"
                dataKey="name"
                width={150}
                tickLine={false}
                axisLine={false}
                tick={{ fontSize: 11, fontWeight: 700, fill: "hsl(var(--foreground))" }}
              />
              <Tooltip content={<GoalTooltip />} cursor={{ fill: "hsl(var(--muted))", opacity: 0.5 }} />
              <Bar dataKey="pct" radius={[10, 10, 10, 10]} barSize={18}>
                {data.map((goal, index) => (
                  <Cell key={`${goal.name}-${index}`} fill={goal.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}
    </section>
  );
}