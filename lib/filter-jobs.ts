import type { Job } from "./jobs-data";
import type { JobStatus } from "./job-status";

export interface JobWithScore extends Job {
  matchScore: number;
}

export interface FilterState {
  keyword: string;
  location: string;
  mode: string;
  experience: string;
  source: string;
  sort: string;
  status: string;
}

function extractSalaryNumeric(salaryRange: string): number {
  const match = salaryRange.match(/(\d+)\s*LPA|(\d+)\s*k|(\d+)/i);
  if (!match) return 0;
  if (match[1]) return parseInt(match[1], 10) * 100000; // LPA
  if (match[2]) return parseInt(match[2], 10) * 1000; // k
  if (match[3]) return parseInt(match[3], 10);
  return 0;
}

export function filterAndSortJobs(
  jobs: JobWithScore[],
  filters: FilterState,
  statusMap?: Record<string, JobStatus>
): JobWithScore[] {
  let result = [...jobs];

  if (filters.status && statusMap) {
    const target = filters.status as JobStatus;
    result = result.filter((j) => (statusMap[j.id] ?? "Not Applied") === target);
  }

  if (filters.keyword.trim()) {
    const k = filters.keyword.trim().toLowerCase();
    result = result.filter(
      (j) =>
        j.title.toLowerCase().includes(k) ||
        j.company.toLowerCase().includes(k)
    );
  }

  if (filters.location) {
    result = result.filter((j) => j.location === filters.location);
  }

  if (filters.mode) {
    result = result.filter((j) => j.mode === filters.mode);
  }

  if (filters.experience) {
    result = result.filter((j) => j.experience === filters.experience);
  }

  if (filters.source) {
    result = result.filter((j) => j.source === filters.source);
  }

  switch (filters.sort) {
    case "match":
      result.sort((a, b) => b.matchScore - a.matchScore);
      break;
    case "oldest":
      result.sort((a, b) => b.postedDaysAgo - a.postedDaysAgo);
      break;
    case "salary-high":
    case "salary-low": {
      const mult = filters.sort === "salary-high" ? -1 : 1;
      result.sort(
        (a, b) =>
          mult *
          (extractSalaryNumeric(a.salaryRange) -
            extractSalaryNumeric(b.salaryRange))
      );
      break;
    }
    default:
      result.sort((a, b) => a.postedDaysAgo - b.postedDaysAgo);
      break;
  }

  return result;
}
