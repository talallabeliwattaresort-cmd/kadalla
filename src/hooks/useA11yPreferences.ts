import { useCallback, useEffect, useState } from 'react';
import type { A11yPreferences } from '../types/catalog';

const STORAGE_KEY = 'kadalla_a11y_prefs_v1';

function getInitialPreferences(): A11yPreferences {
  if (typeof window === 'undefined') {
    return { reducedMotion: false, highContrast: false, largeText: false };
  }
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<A11yPreferences>;
      return {
        reducedMotion:
          typeof parsed.reducedMotion === 'boolean' ? parsed.reducedMotion : prefersReduced,
        highContrast: Boolean(parsed.highContrast),
        largeText: Boolean(parsed.largeText),
      };
    }
  } catch {
    // Ignore storage access errors in private contexts
  }
  return {
    reducedMotion: prefersReduced,
    highContrast: false,
    largeText: false,
  };
}

export function useA11yPreferences() {
  const [prefs, setPrefs] = useState<A11yPreferences>(getInitialPreferences);

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-reduced-motion', String(prefs.reducedMotion));
    root.setAttribute('data-high-contrast', String(prefs.highContrast));
    root.setAttribute('data-large-text', String(prefs.largeText));
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
    } catch {
      // Ignore storage write errors
    }
  }, [prefs]);

  const updatePref = useCallback(
    <K extends keyof A11yPreferences>(key: K, value: A11yPreferences[K]) => {
      setPrefs((prev) => ({ ...prev, [key]: value }));
    },
    []
  );

  const resetPrefs = useCallback(() => {
    const prefersReduced =
      typeof window !== 'undefined'
        ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
        : false;
    setPrefs({
      reducedMotion: prefersReduced,
      highContrast: false,
      largeText: false,
    });
  }, []);

  return { prefs, updatePref, resetPrefs };
}
