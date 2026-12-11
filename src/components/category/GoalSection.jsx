import GoalForm from "@/components/category/GoalForm";
import GoalRow from "@/components/category/GoalRow";

export default function GoalSection({ category, goals = [], onAdd, onSetValue, onDelete }) {
  const sorted = [...goals].sort((a, b) => (a.status === "done") - (b.status === "done"));

  return (
    <div className="space-y-4">
      <GoalForm defaultCategory={category.key} onSubmit={onAdd} accent={category.color} />

      {sorted.length === 0 ? (
        <p className="rounded-3xl border-2 border-dashed border-border p-8 text-center text-sm font-semibold text-muted-foreground">
          No goals here yet. Add one with a number that means done.
        </p>
      ) : (
        <ul className="space-y-2">
          {sorted.map((goal) => (
            <GoalRow key={goal.id} goal={goal} onSetValue={onSetValue} onDelete={onDelete} />
          ))}
        </ul>
      )}
    </div>
  );
}