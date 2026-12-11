import { createFileRoute } from "@tanstack/react-router";
import AppearanceSettings from "@/components/settings/AppearanceSettings";

export const Route = createFileRoute("/_authed/settings")({
  head: () => ({ meta: [{ title: "Settings — Orbit" }] }),
  component: SettingsPage,
});

function SettingsPage() {
  return (
    <div className="space-y-6">
      <header className="pop-in">
        <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-muted-foreground">
          Make it yours
        </p>
        <h1 className="mt-1 font-heading text-4xl font-extrabold leading-none md:text-5xl">Settings</h1>
        <p className="mt-2 max-w-md text-sm font-semibold text-muted-foreground">
          Dark mode, text size and text color for the whole app.
        </p>
      </header>

      <AppearanceSettings />
    </div>
  );
}