import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { useAuth } from "@/lib/AuthContext";
import { DEFAULT_PREFS, applyPrefs, readPrefs, writePrefs } from "@/lib/preferences";
import { playSound, setSoundsEnabled } from "@/lib/sounds";

const PreferencesContext = createContext(null);

/**
 * The visitor's look and sound (dark mode, text size, text colour, effects).
 * Saved per account in this browser and applied to the document root.
 */
export function PreferencesProvider({ children }) {
  const { user } = useAuth();
  const userId = user?.id || null;
  const [prefs, setPrefsState] = useState(DEFAULT_PREFS);
  const current = useRef(DEFAULT_PREFS);

  useEffect(() => {
    const stored = readPrefs(userId);
    current.current = stored;
    setPrefsState(stored);
    applyPrefs(stored);
  }, [userId]);

  useEffect(() => {
    setSoundsEnabled(prefs.sounds !== false);
  }, [prefs.sounds]);

  // One soft pop for every tap on a button or link.
  useEffect(() => {
    const onClick = (event) => {
      const target = event.target instanceof Element ? event.target : null;
      const control = target?.closest("button, a, [role='button']");
      if (!control || control.hasAttribute("data-no-sound")) return;
      if (control.getAttribute("aria-label") === "Move") return;
      playSound("tap");
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  const setPrefs = useCallback(
    (patch) => {
      const next = { ...current.current, ...patch };
      current.current = next;
      setPrefsState(next);
      applyPrefs(next);
      writePrefs(userId, next);
    },
    [userId]
  );

  const reset = useCallback(() => setPrefs(DEFAULT_PREFS), [setPrefs]);

  const value = useMemo(
    () => ({
      dark: !!prefs.dark,
      fontScale: prefs.fontScale,
      textColor: prefs.textColor,
      sounds: prefs.sounds !== false,
      setPrefs,
      reset,
    }),
    [prefs, setPrefs, reset]
  );

  return <PreferencesContext.Provider value={value}>{children}</PreferencesContext.Provider>;
}

export function usePreferences() {
  const context = useContext(PreferencesContext);
  if (!context) throw new Error("usePreferences must be used inside PreferencesProvider");
  return context;
}