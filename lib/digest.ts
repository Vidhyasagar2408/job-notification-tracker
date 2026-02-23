import type { Job } from "./jobs-data";
import { getSourceApplyUrl } from "./jobs-data";
import { loadPreferences } from "./preferences";
import { computeMatchScore } from "./match-score";

export interface DigestJob extends Job {
  matchScore: number;
}

function getTodayKey(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `jobTrackerDigest_${y}-${m}-${d}`;
}

export function getDigestStorageKey(): string {
  return getTodayKey();
}

export function loadDigestForToday(): DigestJob[] | null {
  if (typeof window === "undefined") return null;
  try {
    const key = getTodayKey();
    const stored = localStorage.getItem(key);
    if (!stored) return null;
    const parsed = JSON.parse(stored) as DigestJob[];
    return Array.isArray(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

export function saveDigestForToday(jobs: DigestJob[]): void {
  if (typeof window === "undefined") return;
  try {
    const key = getTodayKey();
    localStorage.setItem(key, JSON.stringify(jobs));
  } catch {
    // Storage full
  }
}

export function generateDigest(jobs: Job[]): DigestJob[] | null {
  const prefs = loadPreferences();
  if (!prefs) return null;

  const withScores = jobs
    .map((job) => ({
      ...job,
      matchScore: computeMatchScore(job, prefs),
    }))
    .sort((a, b) => {
      if (b.matchScore !== a.matchScore) return b.matchScore - a.matchScore;
      return a.postedDaysAgo - b.postedDaysAgo;
    });

  return withScores.slice(0, 10);
}

export function digestToPlainText(jobs: DigestJob[]): string {
  const lines = [
    "Top 10 Jobs For You — 9AM Digest",
    new Date().toLocaleDateString("en-IN", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    }),
    "",
  ];

  jobs.forEach((job, i) => {
    lines.push(`${i + 1}. ${job.title} @ ${job.company}`);
    lines.push(`   ${job.location} · ${job.experience} · Match: ${job.matchScore}`);
    lines.push(`   Apply: ${getSourceApplyUrl(job)}`);
    lines.push("");
  });

  lines.push("This digest was generated based on your preferences.");
  return lines.join("\n");
}
