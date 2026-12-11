import { Check, Loader2, RotateCcw, Save } from "lucide-react";
import { toast } from "sonner";
import { useDrafts } from "@/lib/DraftContext";

export default function SaveBar() {
  const { pending, saving, save, discard } = useDrafts();

  const handleSave = async () => {
    await save();
    toast.success("Changes saved");
  };

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-3xl border-2 border-border bg-white/85 px-4 py-3 shadow-sm backdrop-blur">
      <div className="flex min-w-0 items-center gap-2">
        <span className={`h-2.5 w-2.5 shrink-0 rounded-full ${pending ? "bg-[#FFB020]" : "bg-[#22C55E]"}`} />
        <p className="text-sm font-extrabold">
          {saving
            ? "Saving…"
            : pending
              ? `${pending} unsaved ${pending === 1 ? "change" : "changes"}`
              : "All changes saved"}
        </p>
        <p className="hidden truncate text-[12px] font-semibold text-muted-foreground sm:block">
          {pending ? "Save to keep them for your next visit." : "Everything here is up to date."}
        </p>
      </div>

      <div className="flex shrink-0 items-center gap-2">
        {pending > 0 && (
          <button
            type="button"
            onClick={discard}
            className="flex h-10 items-center gap-1.5 rounded-2xl border-2 border-border px-3 text-sm font-bold text-muted-foreground transition-colors hover:text-foreground"
          >
            <RotateCcw className="h-4 w-4" />
            Discard
          </button>
        )}
        <button
          type="button"
          onClick={handleSave}
          disabled={!pending || saving}
          className="flex h-10 items-center gap-2 rounded-2xl bg-primary px-4 text-sm font-extrabold text-white shadow-lg shadow-primary/30 transition-transform hover:scale-[1.02] disabled:opacity-50 disabled:hover:scale-100"
        >
          {saving ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : pending ? (
            <Save className="h-4 w-4" />
          ) : (
            <Check className="h-4 w-4" />
          )}
          Save
        </button>
      </div>
    </div>
  );
}