import { useAreas } from "@/lib/AreasContext";
import { cn } from "@/lib/utils";

export default function CategorySelect({ value, onChange, className }) {
  const { areas } = useAreas();
  const current = areas.some((area) => area.key === value) ? value : areas[0]?.key || "";

  return (
    <select
      value={current}
      onChange={(event) => onChange(event.target.value)}
      className={cn(
        "h-11 rounded-2xl border-2 border-border bg-white px-3 text-sm font-bold outline-none transition-colors focus:border-primary",
        className
      )}
    >
      {areas.map((area) => (
        <option key={area.key} value={area.key}>
          {area.label}
        </option>
      ))}
    </select>
  );
}