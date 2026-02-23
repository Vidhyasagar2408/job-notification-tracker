const STORAGE_KEY = "jobTrackerTestStatus";

export const TEST_IDS = [
  "preferences-persist",
  "match-score-correct",
  "show-only-matches-toggle",
  "save-job-persist",
  "apply-new-tab",
  "status-update-persist",
  "status-filter-works",
  "digest-top-10",
  "digest-persists",
  "no-console-errors",
] as const;

export type TestId = (typeof TEST_IDS)[number];

export function loadTestStatus(): Record<string, boolean> {
  if (typeof window === "undefined") return {};
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return {};
    const parsed = JSON.parse(stored);
    if (parsed && typeof parsed === "object") {
      const result: Record<string, boolean> = {};
      for (const id of TEST_IDS) {
        const v = parsed[id];
        result[id] = v === true;
      }
      return result;
    }
    return {};
  } catch {
    return {};
  }
}

export function saveTestStatus(status: Record<string, boolean>): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(status));
  } catch {
    // Storage full
  }
}

export function getAllTestsPassed(): boolean {
  const status = loadTestStatus();
  return TEST_IDS.every((id) => status[id] === true);
}

export function clearTestStatus(): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // ignore
  }
}
