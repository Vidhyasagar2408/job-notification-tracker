import type { Job } from "./jobs-data";
import type { UserPreferences } from "./preferences";

/**
 * Compute match score for a job against user preferences.
 * Cap at 100.
 *
 * Rules:
 * +25 if any roleKeyword appears in job.title (case-insensitive)
 * +15 if any roleKeyword appears in job.description
 * +15 if job.location matches preferredLocations
 * +10 if job.mode matches preferredMode
 * +10 if job.experience matches experienceLevel
 * +15 if overlap between job.skills and user.skills (any match)
 * +5 if postedDaysAgo <= 2
 * +5 if source is LinkedIn
 */
export function computeMatchScore(
  job: Job,
  preferences: UserPreferences | null
): number {
  if (!preferences) return 0;

  let score = 0;

  const roleKeywords = preferences.roleKeywords
    .split(",")
    .map((k) => k.trim().toLowerCase())
    .filter(Boolean);

  if (roleKeywords.length > 0) {
    const titleLower = job.title.toLowerCase();
    const descLower = job.description.toLowerCase();
    for (const kw of roleKeywords) {
      if (titleLower.includes(kw)) {
        score += 25;
        break;
      }
    }
    for (const kw of roleKeywords) {
      if (descLower.includes(kw)) {
        score += 15;
        break;
      }
    }
  }

  if (
    preferences.preferredLocations.length > 0 &&
    preferences.preferredLocations.includes(job.location)
  ) {
    score += 15;
  }

  if (
    preferences.preferredMode.length > 0 &&
    preferences.preferredMode.includes(job.mode)
  ) {
    score += 10;
  }

  if (
    preferences.experienceLevel &&
    job.experience === preferences.experienceLevel
  ) {
    score += 10;
  }

  const userSkills = preferences.skills
    .split(",")
    .map((s) => s.trim().toLowerCase())
    .filter(Boolean);

  if (userSkills.length > 0) {
    const jobSkillsLower = job.skills.map((s) => s.toLowerCase());
    const hasOverlap = userSkills.some((us) =>
      jobSkillsLower.some((js) => js.includes(us) || us.includes(js))
    );
    if (hasOverlap) score += 15;
  }

  if (job.postedDaysAgo <= 2) {
    score += 5;
  }

  if (job.source === "LinkedIn") {
    score += 5;
  }

  return Math.min(100, score);
}
