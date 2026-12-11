import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { CATEGORIES } from "@/lib/categories";
import { useLifeData } from "@/lib/useLifeData";
import GoalForm from "@/components/category/GoalForm";
import GoalRow from "@/components/category/GoalRow";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/_authed/goals")({
  component: GoalsPage,
});

function GoalsPage() {
  const life = useLifeData();
  const [filter, setFilter] = useState("all");

  const goals = filter === "all" ? life.goals : life.goals.filter((g) => g.category === filter);
  const done = life.goals.filter((g) => g.status === "done").length;

  return (
    <div className="space-y-6">
      <header className="pop-in">
        <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-muted-foreground">
          every area
        </p>
        <h1 className="mt-1 font-heading text-4xl font-extrabold leading-none md:text-5xl">Goals</h1>
        <p className="mt-2 text-sm font-semibold text-muted-foreground">
          {life.goals.length} in motion, {done} completed.
        </p>
      </header>

      <div className="bubbly-card p-5 md:p-6">
        <GoalForm onSubmit={life.addGoal} />
      </div>

      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setFilter("all")}
          className={cn(
            "chip border-2 px-4 py-2 text-[13px]",
            filter === "all"
              ? "border-primary bg-primary text-white"
              : "border-border bg-white text-muted-foreground"
          )}
        >
          All areas
        </button>
        {CATEGORIES.map((category) => (
          <button
            key={category.key}
            type="button"
            onClick={() => setFilter(category.key)}
            className="chip border-2 px-4 py-2 text-[13px]"
            style={
              filter === category.key
                ? { backgroundColor: category.color, borderColor: category.color, color: "#fff" }
                : { backgroundColor: "#fff", borderColor: category.color, color: category.ink }
            }
          >
            {category.label}
          </button>
        ))}
      </div>

      {goals.length === 0 ? (
        <p className="rounded-3xl border-2 border-dashed border-border p-10 text-center text-sm font-semibold text-muted-foreground">
          No goals here yet.
        </p>
      ) : (
        <ul className="grid gap-3 md:grid-cols-2">
          {goals.map((goal) => (
            <GoalRow
              key={goal.id}
              goal={goal}
              showCategory
              onSetValue={life.setGoalValue}
              onDelete={life.deleteGoal}
            />
          ))}
        </ul>
      )}
    </div>
  );
}