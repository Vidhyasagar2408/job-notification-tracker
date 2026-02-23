"use client";

import { useEffect, useState } from "react";
import {
  getJobStatus,
  setJobStatus,
  loadStatusUpdates,
  type JobStatus,
  type StatusUpdate,
} from "./job-status";

export function useJobStatus(): {
  getStatus: (jobId: string) => JobStatus;
  setStatus: (
    jobId: string,
    status: JobStatus,
    jobTitle: string,
    company: string
  ) => void;
  statusMap: Record<string, JobStatus>;
  statusUpdates: StatusUpdate[];
  refresh: () => void;
} {
  const [statusMap, setStatusMap] = useState<Record<string, JobStatus>>({});
  const [statusUpdates, setStatusUpdates] = useState<StatusUpdate[]>([]);

  const refresh = () => {
    const map: Record<string, JobStatus> = {};
    if (typeof window !== "undefined") {
      try {
        const stored = localStorage.getItem("jobTrackerStatus");
        if (stored) {
          const parsed = JSON.parse(stored);
          if (parsed && typeof parsed === "object") {
            Object.assign(map, parsed);
          }
        }
      } catch {
        // ignore
      }
    }
    setStatusMap(map);
    setStatusUpdates(loadStatusUpdates());
  };

  useEffect(() => {
    refresh();
  }, []);

  const getStatus = (jobId: string): JobStatus => {
    return statusMap[jobId] ?? "Not Applied";
  };

  const setStatus = (
    jobId: string,
    status: JobStatus,
    jobTitle: string,
    company: string
  ) => {
    setJobStatus(jobId, status, jobTitle, company);
    refresh();
  };

  return {
    getStatus,
    setStatus,
    statusMap,
    statusUpdates,
    refresh,
  };
}
