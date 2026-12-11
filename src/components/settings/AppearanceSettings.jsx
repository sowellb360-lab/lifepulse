import { Check, Moon, Palette, RotateCcw, Sun, Type, Volume2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { usePreferences } from "@/lib/PreferencesContext";
import { FONT_SCALES, TEXT_COLORS } from "@/lib/preferences";
import { playSound } from "@/lib/sounds";
import { cn } from "@/lib/utils";

export default function AppearanceSettings() {
  const { dark, fontScale, textColor, sounds, setPrefs, reset } = usePreferences();

  return (
    <div className="space-y-4">
      <section className="bubbly-card p-5 md:p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-start gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-secondary text-secondary-foreground">
              {dark ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
            </span>
            <div>
              <h2 className="font-heading text-lg font-extrabold leading-tight">Dark mode</h2>
              <p className="mt-0.5 max-w-sm text-sm font-semibold text-muted-foreground">
                Switches the whole app to a deep aero night theme.
              </p>
            </div>
          </div>
          <Switch checked={dark} onCheckedChange={(value) => setPrefs({ dark: value })} aria-label="Dark mode" />
        </div>
      </section>

      <section className="bubbly-card p-5 md:p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-start gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-secondary text-secondary-foreground">
              <Volume2 className="h-5 w-5" />
            </span>
            <div>
              <h2 className="font-heading text-lg font-extrabold leading-tight">Sound effects</h2>
              <p className="mt-0.5 max-w-sm text-sm font-semibold text-muted-foreground">
                Bubbly pops when you tap, add or finish something. Free sounds from Mixkit.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => playSound("complete")}
              className="rounded-xl border-2 font-extrabold"
            >
              Test
            </Button>
            <Switch
              checked={sounds}
              onCheckedChange={(value) => setPrefs({ sounds: value })}
              aria-label="Sound effects"
            />
          </div>
        </div>
      </section>

      <section className="bubbly-card p-5 md:p-6">
        <div className="flex items-start gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-secondary text-secondary-foreground">
            <Type className="h-5 w-5" />
          </span>
          <div>
            <h2 className="font-heading text-lg font-extrabold leading-tight">Text size</h2>
            <p className="mt-0.5 text-sm font-semibold text-muted-foreground">
              Scales every heading, label and number in the app.
            </p>
          </div>
        </div>
        <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
          {FONT_SCALES.map((option) => {
            const active = Math.abs(fontScale - option.scale) < 0.001;
            return (
              <button
                key={option.key}
                type="button"
                onClick={() => setPrefs({ fontScale: option.scale })}
                className={cn(
                  "rounded-2xl border-2 px-3 py-2.5 text-sm font-extrabold transition-all",
                  active
                    ? "border-primary bg-primary text-primary-foreground shadow-lg shadow-primary/20"
                    : "border-border bg-white/70 text-muted-foreground hover:border-primary/50 hover:text-foreground"
                )}
              >
                {option.label}
              </button>
            );
          })}
        </div>
      </section>

      <section className="bubbly-card p-5 md:p-6">
        <div className="flex items-start gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-secondary text-secondary-foreground">
            <Palette className="h-5 w-5" />
          </span>
          <div>
            <h2 className="font-heading text-lg font-extrabold leading-tight">Text color</h2>
            <p className="mt-0.5 text-sm font-semibold text-muted-foreground">
              Picks the shade used for your main text.
            </p>
          </div>
        </div>

        <div className="mt-4 grid gap-2 sm:grid-cols-3">
          {TEXT_COLORS.map((option) => {
            const active = textColor === option.key;
            const value = dark ? option.dark : option.light;
            return (
              <button
                key={option.key}
                type="button"
                onClick={() => setPrefs({ textColor: option.key })}
                className={cn(
                  "flex items-center gap-3 rounded-2xl border-2 px-3 py-2.5 text-left transition-all",
                  active
                    ? "border-primary bg-white/80 shadow-lg shadow-primary/10"
                    : "border-border bg-white/60 hover:border-primary/50"
                )}
              >
                <span
                  className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 border-white/80"
                  style={{ background: value ? `hsl(${value})` : "linear-gradient(135deg, #0B2B45, #7FD4FF)" }}
                >
                  {active && (
                    <Check
                      className="h-3.5 w-3.5"
                      style={{ color: value ? "hsl(var(--background))" : "#ffffff" }}
                      strokeWidth={3.5}
                    />
                  )}
                </span>
                <span className="text-sm font-extrabold">{option.label}</span>
              </button>
            );
          })}
        </div>

        <p className="mt-4 rounded-2xl bg-white/70 px-4 py-3 text-sm font-semibold">
          Preview: your tasks, goals and habits use this color.
        </p>
      </section>

      <div className="flex flex-wrap items-center justify-between gap-3 rounded-3xl border-2 border-border bg-white/70 px-4 py-3">
        <p className="text-xs font-semibold text-muted-foreground">Saved for your account in this browser.</p>
        <Button type="button" variant="outline" onClick={reset} className="rounded-2xl border-2 font-extrabold">
          <RotateCcw className="mr-1.5 h-4 w-4" /> Reset to defaults
        </Button>
      </div>
    </div>
  );
}