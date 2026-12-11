import { CATEGORIES } from "@/lib/categories";
import { cn } from "@/lib/utils";

export default function CategorySelect({ value, onChange, className }) {
  return (
    <select
      value={value}
      onChange={(event) => onChange(event.target.value)}
      className={cn(
        "h-11 rounded-2xl border-2 border-border bg-white px-3 text-sm font-bold outline-none transition-colors focus:border-primary",
        className
      )}
    >
      {CATEGORIES.map((category) => (
        <option key={category.key} value={category.key}>
          {category.label}
        </option>
      ))}
    </select>
  );
}