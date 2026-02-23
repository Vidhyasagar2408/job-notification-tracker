export type JobMode = "Remote" | "Hybrid" | "Onsite";
export type JobExperience = "Fresher" | "0-1" | "1-3" | "3-5";

export interface UserPreferences {
  roleKeywords: string;
  preferredLocations: string[];
  preferredMode: JobMode[];
  experienceLevel: JobExperience | "";
  skills: string;
  minMatchScore: number;
}

export const DEFAULT_PREFERENCES: UserPreferences = {
  roleKeywords: "",
  preferredLocations: [],
  preferredMode: [],
  experienceLevel: "",
  skills: "",
  minMatchScore: 40,
};

const STORAGE_KEY = "jobTrackerPreferences";

export function loadPreferences(): UserPreferences | null {
  if (typeof window === "undefined") return null;
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return null;
    const parsed = JSON.parse(stored) as Partial<UserPreferences>;
    return {
      ...DEFAULT_PREFERENCES,
      ...parsed,
      preferredLocations: Array.isArray(parsed.preferredLocations)
        ? parsed.preferredLocations
        : [],
      preferredMode: Array.isArray(parsed.preferredMode)
        ? parsed.preferredMode
        : [],
    };
  } catch {
    return null;
  }
}

export function savePreferences(prefs: UserPreferences): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
  } catch {
    // Storage full
  }
}
