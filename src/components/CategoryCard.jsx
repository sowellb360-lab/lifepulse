import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import ProgressRing from "@/components/ProgressRing";
import AreaIcon from "@/components/AreaIcon";
import { usePreferences } from "@/lib/PreferencesContext";

export default function CategoryCard({
  category,
  openTasks = 0,
  doneTasks = 0,
  streakDays = 0,
  goalPct = 0,
  dragHandleProps,
}) {
  const { dark } = usePreferences();
  const total = openTasks + doneTasks;
  const completion = total === 0 ? 0 : Math.round((doneTasks / total) * 100);
  const ink = dark ? "#EAF7FF" : category.ink;

  return (
    <Link
      to="/category/$key"
      params={{ key: category.key }}
      draggable={false}
      className="bubbly-card bubbly-lift group relative overflow-hidden p-5 text-left"
      style={
        dark
          ? { backgroundColor: `${category.color}26`, borderColor: `${category.color}66` }
          : { backgroundColor: category.soft, borderColor: `${category.color}33` }
      }
    >
      <div
        className="pointer-events-none absolute -right-10 -top-12 h-32 w-32 rounded-full opacity-40 blur-2xl transition-opacity group-hover:opacity-70"
        style={{ backgroundColor: category.color }}
      />
      <div className="relative flex items-start justify-between gap-3">
        <span
          {...dragHandleProps}
          onClick={(event) => {
            event.preventDefault();
            event.stopPropagation();
          }}
          aria-label={`Move ${category.label}`}
          title="Click and hold to move"
          className="cursor-grab touch-none rounded-full transition-transform duration-300 hover:scale-110 active:cursor-grabbing"
        >
          <AreaIcon area={category} size="lg" />
        </span>
        <ArrowUpRight
          className="h-5 w-5 opacity-0 transition-all group-hover:translate-x-0.5 group-hover:opacity-100"
          style={{ color: ink }}
        />
      </div>

      <h3 className="relative mt-4 font-heading text-xl font-extrabold leading-none" style={{ color: ink }}>
        {category.label}
      </h3>
      <p className="relative mt-1 text-[13px] font-medium leading-snug" style={{ color: ink, opacity: 0.72 }}>
        {category.blurb}
      </p>

      <div className="relative mt-4 flex items-end justify-between">
        <div className="space-y-1">
          <p className="font-heading text-2xl font-extrabold leading-none" style={{ color: ink }}>
            {openTasks}
            <span className="ml-1 text-[12px] font-bold uppercase tracking-wide opacity-60">open</span>
          </p>
          <p className="text-[12px] font-semibold" style={{ color: ink, opacity: 0.7 }}>
            {streakDays > 0 ? `${streakDays}-day streak` : "No streak yet"}
          </p>
        </div>
        <ProgressRing value={completion} color={category.color} track={dark ? "#FFFFFF22" : "#FFFFFF"} size={52} />
      </div>
    </Link>
  );
}