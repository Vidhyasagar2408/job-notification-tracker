"use client";

import type { Job } from "@/lib/jobs-data";
import { getSourceApplyUrl } from "@/lib/jobs-data";
import type { JobStatus } from "@/lib/job-status";
import { Button } from "@/components/design-system";

interface JobCardProps {
  job: Job;
  matchScore?: number;
  status: JobStatus;
  onStatusChange: (status: JobStatus) => void;
  isSaved: boolean;
  onView: () => void;
  onSave: () => void;
}

function formatPosted(days: number): string {
  if (days === 0) return "Today";
  if (days === 1) return "1 day ago";
  return `${days} days ago`;
}

function getScoreBadgeClass(score: number): string {
  if (score >= 80) return "border-success bg-success/10 text-success";
  if (score >= 60) return "border-warning bg-warning/10 text-warning";
  if (score >= 40) return "border-text-primary/30 bg-text-primary/5 text-text-primary";
  return "border-text-primary/15 bg-text-primary/5 text-text-primary/60";
}

function getStatusClass(status: JobStatus): string {
  switch (status) {
    case "Applied":
      return "border-status-blue bg-status-blue/10 text-status-blue";
    case "Rejected":
      return "border-status-red bg-status-red/10 text-status-red";
    case "Selected":
      return "border-success bg-success/10 text-success";
    default:
      return "border-text-primary/20 bg-text-primary/5 text-text-primary/70";
  }
}

const STATUS_OPTIONS: JobStatus[] = [
  "Not Applied",
  "Applied",
  "Rejected",
  "Selected",
];

export function JobCard({
  job,
  matchScore,
  status,
  onStatusChange,
  isSaved,
  onView,
  onSave,
}: JobCardProps) {
  return (
    <div className="rounded border border-text-primary/15 bg-background p-4">
      <div className="flex flex-col gap-2">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <h3 className="font-serif text-heading-sm text-text-primary">
            {job.title}
          </h3>
          <div className="flex flex-shrink-0 items-center gap-2">
            {matchScore !== undefined && (
              <span
                className={`rounded border px-2 py-1 font-sans text-body-sm ${getScoreBadgeClass(matchScore)}`}
                style={{ fontSize: "12px" }}
              >
                {matchScore}
              </span>
            )}
            <span
              className="rounded border border-text-primary/15 px-2 py-1 font-sans text-text-primary/70"
              style={{ fontSize: "12px" }}
            >
              {job.source}
            </span>
          </div>
        </div>
        <p className="font-sans text-body-sm text-text-primary/80">
          {job.company}
        </p>
        <p className="font-sans text-body-sm text-text-primary/70">
          {job.location} · {job.mode}
        </p>
        <p className="font-sans text-body-sm text-text-primary/70">
          {job.experience} · {job.salaryRange}
        </p>
        <p className="font-sans text-body-sm text-text-primary/60">
          {formatPosted(job.postedDaysAgo)}
        </p>
      </div>

      <div className="mt-4">
        <span className="font-sans text-body-sm font-medium text-text-primary/80">
          Status
        </span>
        <div className="mt-1 flex flex-wrap gap-1">
          {STATUS_OPTIONS.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => onStatusChange(s)}
              className={`rounded border px-2 py-1 font-sans text-body-sm transition-colors duration-[175ms] ease-in-out ${
                status === s
                  ? getStatusClass(s)
                  : "border-text-primary/15 bg-transparent text-text-primary/60 hover:border-text-primary/30"
              }`}
              style={{ fontSize: "12px" }}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        <Button variant="primary" onClick={onView}>
          View
        </Button>
        <Button variant="secondary" onClick={onSave}>
          {isSaved ? "Saved" : "Save"}
        </Button>
        <a
          href={getSourceApplyUrl(job)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center rounded border border-text-primary/30 px-4 py-2 font-sans text-body-sm font-medium text-text-primary transition-colors duration-[175ms] ease-in-out hover:border-text-primary/50 hover:bg-text-primary/5"
        >
          Apply
        </a>
      </div>
    </div>
  );
}
