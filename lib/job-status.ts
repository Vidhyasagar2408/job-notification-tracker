export type JobStatus = "Not Applied" | "Applied" | "Rejected" | "Selected";

const STORAGE_KEY = "jobTrackerStatus";
const UPDATES_KEY = "jobTrackerStatusUpdates";

export interface StatusUpdate {
  jobId: string;
  jobTitle: string;
  company: string;
  status: JobStatus;
  dateChanged: string;
}

function loadStatusMap(): Record<string, JobStatus> {
  if (typeof window === "undefined") return {};
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return {};
    const parsed = JSON.parse(stored);
    if (parsed && typeof parsed === "object") {
      const result: Record<string, JobStatus> = {};
      const valid: JobStatus[] = ["Not Applied", "Applied", "Rejected", "Selected"];
      for (const [k, v] of Object.entries(parsed)) {
        if (typeof k === "string" && valid.includes(v as JobStatus)) {
          result[k] = v as JobStatus;
        }
      }
      return result;
    }
    return {};
  } catch {
    return {};
  }
}

function saveStatusMap(map: Record<string, JobStatus>): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(map));
  } catch {
    // Storage full
  }
}

export function getJobStatus(jobId: string): JobStatus {
  const map = loadStatusMap();
  const s = map[jobId];
  return s ?? "Not Applied";
}

export function setJobStatus(
  jobId: string,
  status: JobStatus,
  jobTitle: string,
  company: string
): void {
  const map = loadStatusMap();
  map[jobId] = status;
  saveStatusMap(map);

  if (status !== "Not Applied") {
    const updates = loadStatusUpdates();
    updates.unshift({
      jobId,
      jobTitle,
      company,
      status,
      dateChanged: new Date().toISOString(),
    });
    saveStatusUpdates(updates.slice(0, 50));
  }
}

export function loadStatusUpdates(): StatusUpdate[] {
  if (typeof window === "undefined") return [];
  try {
    const stored = localStorage.getItem(UPDATES_KEY);
    if (!stored) return [];
    const parsed = JSON.parse(stored);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveStatusUpdates(updates: StatusUpdate[]): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(UPDATES_KEY, JSON.stringify(updates));
  } catch {
    // Storage full
  }
}
