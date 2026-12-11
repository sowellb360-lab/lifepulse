import { useEffect, useState } from "react";
import { Clock } from "lucide-react";
import GoalCountdown from "@/components/dashboard/GoalCountdown";

function useNow() {
  const [now, setNow] = useState(null);

  useEffect(() => {
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  return now;
}

export default function ClockPanel({ goals = [] }) {
  const now = useNow();

  return (
    <section className="bubbly-card flex flex-wrap items-center justify-between gap-4 p-4 md:p-5">
      <div className="flex min-w-0 items-center gap-3">
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary text-white shadow-lg shadow-primary/30">
          <Clock className="h-6 w-6" strokeWidth={2.4} />
        </span>
        <div className="min-w-0">
          <p className="font-heading text-3xl font-extrabold leading-none tabular-nums">
            {now
              ? now.toLocaleTimeString(undefined, {
                  hour: "numeric",
                  minute: "2-digit",
                  second: "2-digit",
                })
              : "--:--:--"}
          </p>
          <p className="mt-1 truncate text-[12px] font-bold text-muted-foreground">
            {now
              ? now.toLocaleDateString(undefined, {
                  weekday: "long",
                  month: "long",
                  day: "numeric",
                  year: "numeric",
                })
              : "Your local time"}
          </p>
        </div>
      </div>

      <GoalCountdown goals={goals} now={now} />
    </section>
  );
}