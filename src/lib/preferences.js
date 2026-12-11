export const FONT_SCALES = [
  { key: "small", label: "Small", scale: 0.9 },
  { key: "default", label: "Default", scale: 1 },
  { key: "large", label: "Large", scale: 1.12 },
  { key: "huge", label: "Extra large", scale: 1.25 },
];

// Each colour has a light-mode and a dark-mode value so text stays readable.
export const TEXT_COLORS = [
  { key: "default", label: "Theme default", light: null, dark: null },
  { key: "ink", label: "Ink", light: "215 60% 14%", dark: "200 60% 95%" },
  { key: "plum", label: "Plum", light: "300 45% 26%", dark: "300 80% 90%" },
  { key: "forest", label: "Forest", light: "155 55% 18%", dark: "150 65% 88%" },
  { key: "sunset", label: "Sunset", light: "20 80% 28%", dark: "28 100% 88%" },
  { key: "ocean", label: "Ocean", light: "200 85% 22%", dark: "195 95% 88%" },
];

export const DEFAULT_PREFS = { dark: false, fontScale: 1, textColor: "default", sounds: true };

const storageKey = (userId) => `orbit:prefs:${userId || "guest"}`;

export function readPrefs(userId) {
  if (typeof window === "undefined") return DEFAULT_PREFS;
  try {
    const raw = window.localStorage.getItem(storageKey(userId));
    if (!raw) return DEFAULT_PREFS;
    return { ...DEFAULT_PREFS, ...JSON.parse(raw) };
  } catch {
    return DEFAULT_PREFS;
  }
}

export function writePrefs(userId, prefs) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(storageKey(userId), JSON.stringify(prefs));
  } catch {
    // Storage blocked or full: the look still applies for this session.
  }
}

// Applies dark mode, text size and text colour to the document root.
export function applyPrefs(prefs) {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  root.classList.toggle("dark", !!prefs.dark);

  if (prefs.fontScale && prefs.fontScale !== 1) {
    root.style.fontSize = `${Math.round(16 * prefs.fontScale)}px`;
  } else {
    root.style.removeProperty("font-size");
  }

  const color = TEXT_COLORS.find((item) => item.key === prefs.textColor) || TEXT_COLORS[0];
  const value = prefs.dark ? color.dark : color.light;
  if (value) {
    root.style.setProperty("--foreground", value);
    root.style.setProperty("--card-foreground", value);
  } else {
    root.style.removeProperty("--foreground");
    root.style.removeProperty("--card-foreground");
  }
}