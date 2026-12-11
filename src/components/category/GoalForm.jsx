import { useState } from "react";
import { Plus } from "lucide-react";
import CategorySelect from "@/components/CategorySelect";
import { useAreas } from "@/lib/AreasContext";

export default function GoalForm({ defaultCategory = "", onSubmit, accent = "#7C3AED" }) {
  const { areas } = useAreas();
  const [title, setTitle] = useState("");
  const [target, setTarget] = useState("");
  const [unit, setUnit] = useState("");
  const [category, setCategory] = useState(defaultCategory);
  const [due, setDue] = useState("");

  const submit = (event) => {
    event.preventDefault();
    const cleanTitle = title.trim();
    if (!cleanTitle) return;
    onSubmit({
      title: cleanTitle,
      category: category || areas[0]?.key,
      target_value: Number(target) || 1,
      unit: unit.trim(),
      due_date: due || undefined,
    });
    setTitle("");
    setTarget("");
    setUnit("");
    setDue("");
  };

  const inputClass =
    "h-11 rounded-2xl border-2 border-border bg-white px-3 text-sm font-semibold outline-none transition-colors placeholder:font-medium placeholder:text-muted-foreground focus:border-primary";

  return (
    <form onSubmit={submit} className="flex flex-wrap items-center gap-2">
      <input
        value={title}
        onChange={(event) => setTitle(event.target.value)}
        placeholder="New goal, e.g. Run 5k"
        className={`${inputClass} min-w-[180px] flex-1`}
      />
      <input
        value={target}
        onChange={(event) => setTarget(event.target.value)}
        placeholder="Target"
        type="number"
        min="1"
        className={`${inputClass} w-24`}
      />
      <input
        value={unit}
        onChange={(event) => setUnit(event.target.value)}
        placeholder="Unit"
        className={`${inputClass} w-24`}
      />
      <CategorySelect value={category} onChange={setCategory} />
      <input
        type="date"
        value={due}
        onChange={(event) => setDue(event.target.value)}
        aria-label="Target date"
        className={`${inputClass} text-muted-foreground`}
      />
      <button
        type="submit"
        className="flex h-11 w-11 items-center justify-center rounded-2xl text-white shadow-lg transition-transform hover:scale-105 active:scale-95"
        style={{ backgroundColor: accent }}
        aria-label="Add goal"
      >
        <Plus className="h-5 w-5" strokeWidth={3} />
      </button>
    </form>
  );
}