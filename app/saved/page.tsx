"use client";

import { useMemo, useState, useEffect } from "react";
import { JOBS } from "@/lib/jobs-data";
import { useSavedJobs } from "@/lib/use-saved-jobs";
import { useJobStatus } from "@/lib/use-job-status";
import { JobCard } from "@/components/jobs/JobCard";
import { JobModal } from "@/components/jobs/JobModal";
import { EmptyState } from "@/components/design-system";
import { Toast } from "@/components/design-system";
import type { JobStatus } from "@/lib/job-status";

export default function SavedPage() {
  const { savedIds, isSaved, toggleSaved } = useSavedJobs();
  const { getStatus, setStatus } = useJobStatus();
  const [viewingJob, setViewingJob] = useState<typeof JOBS[0] | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    if (toastMessage) {
      const t = setTimeout(() => setToastMessage(null), 3000);
      return () => clearTimeout(t);
    }
  }, [toastMessage]);

  const savedJobs = useMemo(
    () => JOBS.filter((j) => savedIds.includes(j.id)),
    [savedIds]
  );

  return (
    <div className="mx-auto max-w-[960px] px-4 py-16">
      <h1 className="font-serif text-heading-lg text-text-primary">
        Saved
      </h1>
      <p className="mt-4 font-sans text-body text-text-primary/80">
        Jobs you have bookmarked for later.
      </p>

      <div className="mt-6">
        {savedJobs.length === 0 ? (
          <EmptyState
            title="Nothing saved yet"
            message="When you find jobs you like on the Dashboard, save them here to review and apply later."
          />
        ) : (
          <div className="flex flex-col gap-4">
            {savedJobs.map((job) => (
              <JobCard
                key={job.id}
                job={job}
                status={getStatus(job.id)}
                onStatusChange={(s: JobStatus) => {
                  setStatus(job.id, s, job.title, job.company);
                  if (s !== "Not Applied") setToastMessage(`Status updated: ${s}`);
                }}
                isSaved={true}
                onView={() => setViewingJob(job)}
                onSave={() => toggleSaved(job.id)}
              />
            ))}
          </div>
        )}
      </div>

      <JobModal
        job={viewingJob}
        onClose={() => setViewingJob(null)}
      />
      {toastMessage && (
        <Toast message={toastMessage} onDismiss={() => setToastMessage(null)} />
      )}
    </div>
  );
}
