"use client";

import { useEffect, useState } from "react";

const STORAGE_KEY = "job-notification-tracker-saved";

export function useSavedJobs(): {
  savedIds: string[];
  isSaved: (id: string) => boolean;
  toggleSaved: (id: string) => void;
} {
  const [savedIds, setSavedIds] = useState<string[]>([]);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed)) {
          setSavedIds(parsed);
        }
      }
    } catch {
      setSavedIds([]);
    }
  }, []);

  const persist = (ids: string[]) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
      setSavedIds(ids);
    } catch {
      // Storage full or unavailable
    }
  };

  const isSaved = (id: string) => savedIds.includes(id);

  const toggleSaved = (id: string) => {
    const next = isSaved(id)
      ? savedIds.filter((s) => s !== id)
      : [...savedIds, id];
    persist(next);
  };

  return { savedIds, isSaved, toggleSaved };
}
