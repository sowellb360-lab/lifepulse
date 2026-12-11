import { useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { Check, Plus } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { AREA_ICONS, COLOR_OPTIONS, ICON_OPTIONS, PALETTE } from "@/lib/areas";
import { useAreas } from "@/lib/AreasContext";
import { cn } from "@/lib/utils";

export default function NewAreaDialog() {
  const { addArea } = useAreas();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [icon, setIcon] = useState("Sparkles");
  const [color, setColor] = useState("purple");
  const [hours, setHours] = useState("1");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const accent = PALETTE[color] || PALETTE.purple;

  const submit = async (event) => {
    event.preventDefault();
    const clean = name.trim();
    if (!clean || saving) return;
    setSaving(true);
    setError("");
    let slug = "";
    try {
      slug = await addArea({ name: clean, icon, color, hours: Number(hours) || 0 });
    } catch (err) {
      setError("That area did not save. Try again in a moment.");
    }
    setSaving(false);
    if (!slug) return;
    setOpen(false);
    setName("");
    setHours("1");
    // let the dialog close and the new area settle before moving pages
    setTimeout(() => navigate({ to: "/category/$key", params: { key: slug } }), 0);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <button
          type="button"
          className="bubbly-card bubbly-lift flex flex-col items-start justify-between gap-3 border-dashed p-5 text-left"
        >
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-secondary text-primary">
            <Plus className="h-6 w-6" strokeWidth={2.6} />
          </span>
          <div>
            <h3 className="font-heading text-lg font-extrabold leading-tight">Add an area</h3>
            <p className="mt-1 text-[13px] font-medium text-muted-foreground">
              Make room for something new in your life.
            </p>
          </div>
        </button>
      </DialogTrigger>

      <DialogContent className="rounded-[28px] border-2 border-border sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="font-heading text-2xl font-extrabold">New area</DialogTitle>
          <DialogDescription className="text-sm font-semibold text-muted-foreground">
            Name it, give it a look, and set how much of your day it gets.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={submit} className="space-y-4">
          <div>
            <label className="text-[11px] font-extrabold uppercase tracking-widest text-muted-foreground">
              Name
            </label>
            <input
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Learning, Money, Family…"
              className="mt-1 h-11 w-full rounded-2xl border-2 border-border bg-white px-4 text-sm font-semibold outline-none transition-colors placeholder:font-medium placeholder:text-muted-foreground focus:border-primary"
            />
          </div>

          <div>
            <span className="text-[11px] font-extrabold uppercase tracking-widest text-muted-foreground">
              Icon
            </span>
            <div className="mt-1 grid grid-cols-5 gap-2">
              {ICON_OPTIONS.map((key) => {
                const Icon = AREA_ICONS[key];
                const active = icon === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setIcon(key)}
                    aria-label={`Use the ${key} icon`}
                    aria-pressed={active}
                    className={cn(
                      "flex h-10 items-center justify-center rounded-xl border-2 transition-all",
                      active ? "text-white" : "border-border bg-white text-muted-foreground hover:border-primary/50"
                    )}
                    style={active ? { backgroundColor: accent.color, borderColor: accent.color } : undefined}
                  >
                    <Icon className="h-4 w-4" strokeWidth={2.6} />
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <span className="text-[11px] font-extrabold uppercase tracking-widest text-muted-foreground">
              Color
            </span>
            <div className="mt-1 flex flex-wrap gap-2">
              {COLOR_OPTIONS.map((key) => {
                const swatch = PALETTE[key];
                const active = color === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setColor(key)}
                    aria-label={`Use the ${key} color`}
                    aria-pressed={active}
                    className="flex h-8 w-8 items-center justify-center rounded-full ring-offset-2 transition-transform hover:scale-110"
                    style={{ backgroundColor: swatch.color, boxShadow: active ? `0 0 0 3px ${swatch.soft}` : undefined }}
                  >
                    {active && <Check className="h-4 w-4 text-white" strokeWidth={3.5} />}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label className="text-[11px] font-extrabold uppercase tracking-widest text-muted-foreground">
              Hours a day
            </label>
            <input
              value={hours}
              onChange={(event) => setHours(event.target.value)}
              type="number"
              min="0"
              max="24"
              step="0.5"
              className="mt-1 h-11 w-28 rounded-2xl border-2 border-border bg-white px-3 text-sm font-semibold outline-none focus:border-primary"
            />
          </div>

          {error && <p className="text-sm font-bold text-destructive">{error}</p>}

          <button
            type="submit"
            disabled={saving || !name.trim()}
            className="flex h-11 w-full items-center justify-center gap-2 rounded-2xl font-heading text-sm font-extrabold text-white shadow-lg transition-transform hover:scale-[1.02] disabled:opacity-60"
            style={{ backgroundColor: accent.color, boxShadow: `0 14px 26px -18px ${accent.color}` }}
          >
            <Plus className="h-4 w-4" strokeWidth={3} />
            {saving ? "Creating…" : "Create area"}
          </button>
        </form>
      </DialogContent>
    </Dialog>
  );
}