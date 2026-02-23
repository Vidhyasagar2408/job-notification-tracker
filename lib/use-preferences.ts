"use client";

import { useEffect, useState } from "react";
import {
  loadPreferences,
  savePreferences,
  type UserPreferences,
  DEFAULT_PREFERENCES,
} from "./preferences";

export function usePreferences(): {
  preferences: UserPreferences | null;
  setPreferences: (prefs: UserPreferences) => void;
  hasPreferences: boolean;
} {
  const [preferences, setPrefsState] = useState<UserPreferences | null>(null);

  useEffect(() => {
    const loaded = loadPreferences();
    setPrefsState(loaded);
  }, []);

  const setPreferences = (prefs: UserPreferences) => {
    const sanitized: UserPreferences = {
      ...DEFAULT_PREFERENCES,
      ...prefs,
      preferredLocations: prefs.preferredLocations ?? [],
      preferredMode: prefs.preferredMode ?? [],
      minMatchScore: Math.max(0, Math.min(100, prefs.minMatchScore ?? 40)),
    };
    savePreferences(sanitized);
    setPrefsState(sanitized);
  };

  return {
    preferences,
    setPreferences,
    hasPreferences: preferences !== null,
  };
}
