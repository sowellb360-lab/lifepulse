import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import ProgressRing from "@/components/ProgressRing";

export default function CategoryCard({ category, openTasks = 0, doneTasks = 0, streakDays = 0, goalPct = 0 }) {
  const Icon = category.icon;
  const total = openTasks + doneTasks;
  const completion = total === 0 ? 0 : Math.round((doneTasks / total) * 100);

  return (
    <Link
      to="/category/$key"
      params={{ key: category.key }}
      className="bubbly-card bubbly-lift group relative overflow-hidden p-5 text-left"
      style={{ backgroundColor: category.soft, borderColor: `${category.color}33` }}
    >
      <div
        className="pointer-events-none absolute -right-10 -top-12 h-32 w-32 rounded-full opacity-40 blur-2xl transition-opacity group-hover:opacity-70"
        style={{ backgroundColor: category.color }}
      />
      <div className="relative flex items-start justify-between gap-3">
        <span
          className="flex h-12 w-12 items-center justify-center rounded-2xl text-white shadow-lg"
          style={{ backgroundColor: category.color, boxShadow: `0 12px 22px -12px ${category.color}` }}
        >
          <Icon className="h-6 w-6" strokeWidth={2.4} />
        </span>
        <ArrowUpRight
          className="h-5 w-5 opacity-0 transition-all group-hover:translate-x-0.5 group-hover:opacity-100"
          style={{ color: category.ink }}
        />
      </div>

      <h3 className="relative mt-4 font-heading text-xl font-extrabold leading-none" style={{ color: category.ink }}>
        {category.label}
      </h3>
      <p className="relative mt-1 text-[13px] font-medium leading-snug" style={{ color: category.ink, opacity: 0.72 }}>
        {category.blurb}
      </p>

      <div className="relative mt-4 flex items-end justify-between">
        <div className="space-y-1">
          <p className="font-heading text-2xl font-extrabold leading-none" style={{ color: category.ink }}>
            {openTasks}
            <span className="ml-1 text-[12px] font-bold uppercase tracking-wide opacity-60">open</span>
          </p>
          <p className="text-[12px] font-semibold" style={{ color: category.ink, opacity: 0.7 }}>
            {streakDays > 0 ? `${streakDays}-day streak` : "No streak yet"}
          </p>
        </div>
        <ProgressRing value={completion} color={category.color} track="#FFFFFF" size={52} />
      </div>
    </Link>
  );
}