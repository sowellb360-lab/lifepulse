import { Link, useRouterState } from "@tanstack/react-router";
import { BarChart3, LayoutGrid, LogOut, Settings } from "lucide-react";
import { useAreas } from "@/lib/AreasContext";
import { useAuth } from "@/lib/AuthContext";
import { cn } from "@/lib/utils";
import AreaIcon from "@/components/AreaIcon";

export default function AppShell({ children }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const { user, logout } = useAuth();
  const { areas } = useAreas();
  const firstName = (user?.full_name || "there").split(" ")[0];
  const initial = (user?.full_name || user?.email || "?").charAt(0).toUpperCase();

  const isActive = (to) => (to === "/" ? pathname === "/" : pathname.startsWith(to));

  const navLink = ({ to, label, Icon, color, params }) => (
    <Link
      key={params?.key ? `${to}-${params.key}` : to}
      to={to}
      params={params}
      className={cn(
        "group flex items-center gap-3 rounded-2xl px-3 py-2.5 text-sm font-bold transition-all",
        isActive(to)
          ? "bg-white text-foreground shadow-lg shadow-primary/20 ring-1 ring-white"
          : "text-muted-foreground hover:bg-white/60 hover:text-foreground"
      )}
    >
      <AreaIcon icon={Icon} color={color} size="sm" className="transition-transform group-hover:scale-110" />
      {label}
    </Link>
  );

  return (
    <div className="min-h-screen">
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="aero-sun absolute -right-16 -top-24 h-80 w-80 rounded-full" />
        <span className="aero-bubble float-slow absolute left-[6%] top-[10%] h-24 w-24" />
        <span className="aero-bubble float-slow absolute right-[12%] top-[24%] h-16 w-16 [animation-delay:-3s]" />
        <span className="aero-bubble float-slow absolute left-[44%] top-[4%] h-10 w-10 [animation-delay:-5s]" />
        <span className="aero-bubble float-slow absolute bottom-[18%] left-[22%] h-20 w-20 [animation-delay:-7s]" />
        <span className="aero-bubble float-slow absolute bottom-[10%] right-[26%] h-12 w-12 [animation-delay:-2s]" />
        <span className="aero-bubble drift-slow absolute left-[30%] top-[46%] h-8 w-8 opacity-70" />
        <span className="aero-bubble drift-slow absolute right-[8%] bottom-[40%] h-14 w-14 opacity-60 [animation-delay:-4s]" />
        <span className="aero-bubble drift-slow absolute left-[62%] top-[22%] h-6 w-6 opacity-80 [animation-delay:-8s]" />
        <span className="aero-bubble drift-slow absolute left-[12%] bottom-[30%] h-10 w-10 opacity-50 [animation-delay:-6s]" />
      </div>

      {/* Desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-72 flex-col gap-6 border-r-2 border-white/80 bg-white/55 p-6 shadow-[0_0_50px_-14px_rgba(3,88,150,0.4)] backdrop-blur-xl md:flex">
        <Link to="/" className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-[#00A6FB] via-[#00D4FF] to-[#7BE495] font-heading text-xl font-extrabold text-white shadow-lg shadow-primary/30">
            O
          </span>
          <span>
            <span className="block font-heading text-xl font-extrabold leading-none">Orbit</span>
            <span className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground">
              life dashboard
            </span>
          </span>
        </Link>

        <nav className="flex flex-1 flex-col gap-1.5 overflow-y-auto">
          {navLink({ to: "/", label: "Dashboard", Icon: LayoutGrid, color: "#7C3AED" })}
          {navLink({ to: "/stats", label: "Stats", Icon: BarChart3, color: "#22B8F0" })}
          {navLink({ to: "/settings", label: "Settings", Icon: Settings, color: "#94A3B8" })}
          <p className="mt-4 px-3 text-[11px] font-extrabold uppercase tracking-widest text-muted-foreground">
            Your areas
          </p>
          {areas.map((area) =>
            navLink({
              to: "/category/$key",
              params: { key: area.key },
              label: area.label,
              Icon: area.icon,
              color: area.color,
            })
          )}
        </nav>

        <div className="rounded-3xl border-2 border-white/80 bg-white/80 p-3 shadow-sm">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary font-heading font-extrabold text-primary">
              {initial}
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-extrabold leading-tight">{user?.full_name || "You"}</p>
              <p className="truncate text-[11px] font-semibold text-muted-foreground">{user?.email}</p>
            </div>
            <button
              type="button"
              onClick={() => logout()}
              aria-label="Sign out"
              className="rounded-xl p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        </div>
      </aside>

      {/* Mobile top bar */}
      <div className="sticky top-0 z-30 border-b-2 border-white/80 bg-white/70 backdrop-blur-xl md:hidden">
        <div className="flex items-center justify-between px-4 py-3">
          <Link to="/" className="flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#00A6FB] via-[#00D4FF] to-[#7BE495] font-heading text-base font-extrabold text-white">
              O
            </span>
            <span className="font-heading text-lg font-extrabold">Orbit</span>
          </Link>
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-muted-foreground">{firstName}</span>
            <button
              type="button"
              onClick={() => logout()}
              aria-label="Sign out"
              className="rounded-xl border-2 border-border p-1.5 text-muted-foreground"
            >
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        </div>
        <nav className="flex gap-2 overflow-x-auto px-4 pb-3">
          <Link
            to="/"
            className={cn(
              "chip shrink-0 border-2",
              isActive("/") ? "border-primary bg-primary text-white" : "border-border bg-white text-muted-foreground"
            )}
          >
            Dashboard
          </Link>
          <Link
            to="/stats"
            className={cn(
              "chip shrink-0 border-2",
              isActive("/stats")
                ? "border-primary bg-primary text-white"
                : "border-border bg-white text-muted-foreground"
            )}
          >
            Stats
          </Link>
          <Link
            to="/settings"
            className={cn(
              "chip shrink-0 border-2",
              isActive("/settings")
                ? "border-primary bg-primary text-white"
                : "border-border bg-white text-muted-foreground"
            )}
          >
            Settings
          </Link>
          {areas.map((area) => (
            <Link
              key={area.key}
              to="/category/$key"
              params={{ key: area.key }}
              className="chip shrink-0 border-2"
              style={
                isActive(`/category/${area.key}`)
                  ? { backgroundColor: area.color, borderColor: area.color, color: "#fff" }
                  : { backgroundColor: "#fff", borderColor: area.color, color: area.ink }
              }
            >
              {area.label}
            </Link>
          ))}
        </nav>
      </div>

      <main className="min-w-0 md:pl-72">
        <div
          key={pathname}
          className="page-enter mx-auto w-full min-w-0 max-w-6xl overflow-x-hidden px-4 pb-16 pt-6 md:px-8 md:pt-10"
        >
          {children}
        </div>
      </main>
    </div>
  );
}