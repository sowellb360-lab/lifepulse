import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { useAuth } from "@/lib/AuthContext";
import { DEFAULT_PREFS, applyPrefs, readPrefs, writePrefs } from "@/lib/preferences";

const PreferencesContext = createContext(null);

/**
 * The visitor's look (dark mode, text size, text colour). Saved per account in
 * this browser and applied to the document root, so every page follows it.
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