"use client";

import type { Job } from "@/lib/jobs-data";
import { getSourceApplyUrl } from "@/lib/jobs-data";
import { Button } from "@/components/design-system";

interface JobModalProps {
  job: Job | null;
  onClose: () => void;
}

export function JobModal({ job, onClose }: JobModalProps) {
  if (!job) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-text-primary/20 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="job-modal-title"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-text overflow-y-auto rounded border border-text-primary/15 bg-background p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex flex-col gap-4">
          <div className="flex items-start justify-between gap-4">
            <h2
              id="job-modal-title"
              className="font-serif text-heading text-text-primary"
            >
              {job.title}
            </h2>
            <button
              type="button"
              onClick={onClose}
              className="flex-shrink-0 rounded border border-text-primary/20 p-1 font-sans text-body-sm text-text-primary transition-colors duration-[175ms] ease-in-out hover:border-text-primary/40"
              aria-label="Close"
            >
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M4 4l12 12M16 4L4 16" />
              </svg>
            </button>
          </div>
          <p className="font-sans text-body text-text-primary/80">
            {job.company} · {job.location} · {job.mode}
          </p>
          <p className="font-sans text-body text-text-primary/80">
            {job.experience} · {job.salaryRange}
          </p>
          <div>
            <h4 className="mb-2 font-sans text-body-sm font-medium text-text-primary">
              Description
            </h4>
            <p className="font-sans text-body-sm text-text-primary/80 leading-relaxed">
              {job.description}
            </p>
          </div>
          <div>
            <h4 className="mb-2 font-sans text-body-sm font-medium text-text-primary">
              Skills
            </h4>
            <div className="flex flex-wrap gap-2">
              {job.skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded border border-text-primary/15 px-2 py-1 font-sans text-body-sm text-text-primary/80"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
          <div className="flex gap-2 pt-2">
            <a
              href={getSourceApplyUrl(job)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded border border-accent bg-accent px-4 py-2 font-sans text-body-sm font-medium text-background transition-colors duration-[175ms] ease-in-out hover:bg-accent/90"
            >
              Apply
            </a>
            <Button variant="secondary" onClick={onClose}>
              Close
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
