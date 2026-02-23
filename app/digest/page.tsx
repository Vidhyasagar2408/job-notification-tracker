"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { JOBS, getSourceApplyUrl } from "@/lib/jobs-data";
import { usePreferences } from "@/lib/use-preferences";
import { useJobStatus } from "@/lib/use-job-status";
import {
  loadDigestForToday,
  saveDigestForToday,
  generateDigest,
  digestToPlainText,
  type DigestJob,
} from "@/lib/digest";
import { Button } from "@/components/design-system";

function formatDate(): string {
  return new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default function DigestPage() {
  const { preferences } = usePreferences();
  const { statusUpdates } = useJobStatus();
  const [digest, setDigest] = useState<DigestJob[] | null>(null);
  const [copied, setCopied] = useState(false);

  const loadExisting = useCallback(() => {
    const loaded = loadDigestForToday();
    setDigest(loaded);
  }, []);

  useEffect(() => {
    loadExisting();
  }, [loadExisting]);

  const handleGenerate = () => {
    if (!preferences) return;
    const existing = loadDigestForToday();
    if (existing && existing.length > 0) {
      setDigest(existing);
      return;
    }
    const generated = generateDigest(JOBS);
    if (generated && generated.length > 0) {
      saveDigestForToday(generated);
      setDigest(generated);
    } else {
      setDigest([]);
    }
  };

  const handleCopy = async () => {
    if (!digest || digest.length === 0) return;
    const text = digestToPlainText(digest);
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Copy failed
    }
  };

  const handleEmailDraft = () => {
    if (!digest || digest.length === 0) return;
    const body = digestToPlainText(digest);
    const subject = encodeURIComponent("My 9AM Job Digest");
    const bodyEncoded = encodeURIComponent(body);
    window.location.href = `mailto:?subject=${subject}&body=${bodyEncoded}`;
  };

  const hasPreferences = preferences !== null;

  if (!hasPreferences) {
    return (
      <div className="mx-auto max-w-text px-4 py-16">
        <h1 className="font-serif text-heading-lg text-text-primary">Digest</h1>
        <p className="mt-4 font-sans text-body text-text-primary/80">
          Your daily summary of matched jobs.
        </p>
        <div className="mt-6 rounded border border-text-primary/15 bg-background p-6">
          <p className="font-sans text-body text-text-primary/80">
            Set preferences to generate a personalized digest.
          </p>
          <Link
            href="/settings"
            className="mt-4 inline-block font-sans text-body-sm font-medium text-accent"
          >
            Go to Settings →
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-text px-4 py-16">
      <h1 className="font-serif text-heading-lg text-text-primary">Digest</h1>
      <p className="mt-4 font-sans text-body text-text-primary/80">
        Your daily summary of matched jobs.
      </p>

      <p className="mt-4 font-sans text-body-sm text-text-primary/60">
        Demo Mode: Daily 9AM trigger simulated manually.
      </p>

      {statusUpdates.length > 0 && (
        <div className="mt-6 rounded border border-text-primary/15 bg-[#FFFFFF] p-6">
          <h2 className="font-serif text-heading-sm text-text-primary">
            Recent Status Updates
          </h2>
          <div className="mt-4 flex flex-col gap-4">
            {statusUpdates.map((u, i) => (
              <div
                key={`${u.jobId}-${u.dateChanged}-${i}`}
                className="border-b border-text-primary/10 pb-4 last:border-0 last:pb-0"
              >
                <p className="font-sans text-body-sm font-medium text-text-primary">
                  {u.jobTitle} @ {u.company}
                </p>
                <p className="font-sans text-body-sm text-text-primary/70">
                  {u.status} · {new Date(u.dateChanged).toLocaleDateString()}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="mt-6">
        <Button variant="primary" onClick={handleGenerate}>
          Generate Today&apos;s 9AM Digest (Simulated)
        </Button>
      </div>

      {digest !== null && digest.length === 0 && (
        <div className="mt-6 rounded border border-text-primary/15 bg-background p-6">
          <p className="font-sans text-body text-text-primary/80">
            No matching roles today. Check again tomorrow.
          </p>
        </div>
      )}

      {digest !== null && digest.length > 0 && (
        <div className="mt-6">
          <div className="rounded border border-text-primary/15 bg-[#FFFFFF] p-6">
            <h2 className="font-serif text-heading text-text-primary">
              Top 10 Jobs For You — 9AM Digest
            </h2>
            <p className="mt-2 font-sans text-body-sm text-text-primary/70">
              {formatDate()}
            </p>

            <div className="mt-6 flex flex-col gap-6">
              {digest.map((job) => (
                <div
                  key={job.id}
                  className="border-b border-text-primary/10 pb-6 last:border-0 last:pb-0"
                >
                  <h3 className="font-serif text-heading-sm text-text-primary">
                    {job.title}
                  </h3>
                  <p className="mt-1 font-sans text-body-sm text-text-primary/80">
                    {job.company}
                  </p>
                  <p className="mt-1 font-sans text-body-sm text-text-primary/70">
                    {job.location} · {job.experience}
                  </p>
                  <p className="mt-1 font-sans text-body-sm text-text-primary/70">
                    Match Score: {job.matchScore}
                  </p>
                  <a
                    href={getSourceApplyUrl(job)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-block rounded border border-accent bg-accent px-4 py-2 font-sans text-body-sm font-medium text-background transition-colors duration-[175ms] ease-in-out hover:bg-accent/90"
                  >
                    Apply
                  </a>
                </div>
              ))}
            </div>

            <p className="mt-6 font-sans text-body-sm text-text-primary/60">
              This digest was generated based on your preferences.
            </p>

            <div className="mt-6 flex flex-wrap gap-4">
              <Button
                variant="secondary"
                onClick={handleCopy}
              >
                {copied ? "Copied" : "Copy Digest to Clipboard"}
              </Button>
              <Button variant="secondary" onClick={handleEmailDraft}>
                Create Email Draft
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
