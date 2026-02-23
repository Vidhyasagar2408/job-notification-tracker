"use client";

import { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import { JOBS } from "@/lib/jobs-data";
import {
  filterAndSortJobs,
  type FilterState,
  type JobWithScore,
} from "@/lib/filter-jobs";
import { useSavedJobs } from "@/lib/use-saved-jobs";
import { usePreferences } from "@/lib/use-preferences";
import { useJobStatus } from "@/lib/use-job-status";
import { computeMatchScore } from "@/lib/match-score";
import { JobCard } from "@/components/jobs/JobCard";
import { JobModal } from "@/components/jobs/JobModal";
import { FilterBar } from "@/components/jobs/FilterBar";
import { Toast } from "@/components/design-system";
import type { JobStatus } from "@/lib/job-status";

const DEFAULT_FILTERS: FilterState = {
  keyword: "",
  location: "",
  mode: "",
  experience: "",
  source: "",
  sort: "latest",
  status: "",
};

const LOCATIONS = Array.from(new Set(JOBS.map((j) => j.location))).sort();

export default function DashboardPage() {
  const [filters, setFilters] = useState<FilterState>(DEFAULT_FILTERS);
  const [showOnlyMatches, setShowOnlyMatches] = useState(false);
  const [viewingJob, setViewingJob] = useState<typeof JOBS[0] | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const { isSaved, toggleSaved } = useSavedJobs();
  const { preferences } = usePreferences();
  const { getStatus, setStatus, statusMap } = useJobStatus();

  useEffect(() => {
    if (toastMessage) {
      const t = setTimeout(() => setToastMessage(null), 3000);
      return () => clearTimeout(t);
    }
  }, [toastMessage]);

  const jobsWithScores = useMemo((): JobWithScore[] => {
    return JOBS.map((job) => ({
      ...job,
      matchScore: computeMatchScore(job, preferences),
    }));
  }, [preferences]);

  const filteredJobs = useMemo(() => {
    let result = filterAndSortJobs(jobsWithScores, filters, statusMap);
    if (showOnlyMatches && preferences) {
      const threshold = preferences.minMatchScore;
      result = result.filter((j) => j.matchScore >= threshold);
    }
    return result;
  }, [jobsWithScores, filters, showOnlyMatches, preferences, statusMap]);

  const hasPreferences = preferences !== null;

  return (
    <div className="mx-auto max-w-[960px] px-4 py-16">
      <h1 className="font-serif text-heading-lg text-text-primary">
        Dashboard
      </h1>
      <p className="mt-4 font-sans text-body text-text-primary/80">
        Your matched jobs at a glance.
      </p>

      {!hasPreferences && (
        <div className="mt-6 rounded border border-text-primary/15 bg-text-primary/5 p-4">
          <p className="font-sans text-body text-text-primary/80">
            Set your preferences to activate intelligent matching.
          </p>
          <Link
            href="/settings"
            className="mt-2 inline-block font-sans text-body-sm font-medium text-accent"
          >
            Go to Settings →
          </Link>
        </div>
      )}

      <div className="mt-6">
        <FilterBar
          filters={filters}
          onChange={setFilters}
          locations={LOCATIONS}
        />
      </div>

      {hasPreferences && (
        <div className="mt-4 flex items-center gap-2">
          <input
            type="checkbox"
            id="show-matches"
            checked={showOnlyMatches}
            onChange={(e) => setShowOnlyMatches(e.target.checked)}
            className="h-4 w-4 rounded border-text-primary/30 text-accent"
          />
          <label
            htmlFor="show-matches"
            className="cursor-pointer font-sans text-body-sm text-text-primary"
          >
            Show only jobs above my threshold
          </label>
        </div>
      )}

      <div className="mt-6">
        {filteredJobs.length === 0 ? (
          <div className="rounded border border-text-primary/15 bg-background p-4">
            <p className="font-sans text-body text-text-primary/80">
              {showOnlyMatches
                ? "No roles match your criteria. Adjust filters or lower threshold."
                : "No jobs match your search."}
            </p>
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            {filteredJobs.map((job) => (
              <JobCard
                key={job.id}
                job={job}
                matchScore={hasPreferences ? job.matchScore : undefined}
                status={getStatus(job.id)}
                onStatusChange={(s: JobStatus) => {
                  setStatus(job.id, s, job.title, job.company);
                  if (s !== "Not Applied") setToastMessage(`Status updated: ${s}`);
                }}
                isSaved={isSaved(job.id)}
                onView={() => setViewingJob(job)}
                onSave={() => toggleSaved(job.id)}
              />
            ))}
          </div>
        )}
      </div>

      <JobModal job={viewingJob} onClose={() => setViewingJob(null)} />
      {toastMessage && (
        <Toast message={toastMessage} onDismiss={() => setToastMessage(null)} />
      )}
    </div>
  );
}
