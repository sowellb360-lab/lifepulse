import { Timer } from "lucide-react";
import { useAreas } from "@/lib/AreasContext";

const formatLeft = (ms) => {
  if (ms <= 0) return null;
  const days = Math.floor(ms / 86400000);
  const hours = Math.floor((ms % 86400000) / 3600000);
  const minutes = Math.floor((ms % 3600000) / 60000);
  if (days > 0) return `${days}d ${hours}h`;
  if (hours > 0) return `${hours}h ${minutes}m`;
  return `${minutes}m`;
};

export default function GoalCountdown({ goals = [], now }) {
  const { get } = useAreas();

  const next = goals
    .filter((goal) => goal.status !== "done" && goal.due_date)
    .sort((a, b) => String(a.due_date).localeCompare(String(b.due_date)))[0];

  const deadline = next ? new Date(`${next.due_date}T23:59:59`) : null;
  const left = now && deadline ? formatLeft(deadline - now) : null;
  const area = next ? get(next.category) : null;

  return (
    <div className="flex min-w-0 items-center gap-3 rounded-2xl bg-secondary/70 px-4 py-3">
      <Timer className="h-5 w-5 shrink-0 text-primary" strokeWidth={2.6} />
      <div className="min-w-0">
        <p className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-muted-foreground">
          Time left for goals
        </p>
        {!next ? (
          <p className="truncate text-sm font-bold text-muted-foreground">No goal deadlines set yet</p>
        ) : (
          <>
            <p className="font-heading text-xl font-extrabold leading-tight tabular-nums">
              {!now ? "—" : left || "Deadline passed"}
            </p>
            <p className="truncate text-[12px] font-bold" style={{ color: area?.ink }}>
              {next.title}
              <span className="font-semibold text-muted-foreground"> · {area?.label}</span>
            </p>
          </>
        )}
      </div>
    </div>
  );
}