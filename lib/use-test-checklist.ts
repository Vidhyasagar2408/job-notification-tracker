"use client";

import { useEffect, useState } from "react";
import {
  loadTestStatus,
  saveTestStatus,
  clearTestStatus,
  getAllTestsPassed,
  TEST_IDS,
  type TestId,
} from "./test-checklist";

export function useTestChecklist() {
  const [status, setStatus] = useState<Record<string, boolean>>({});

  useEffect(() => {
    setStatus(loadTestStatus());
  }, []);

  const toggle = (id: TestId, checked: boolean) => {
    const next = { ...status, [id]: checked };
    setStatus(next);
    saveTestStatus(next);
  };

  const reset = () => {
    clearTestStatus();
    setStatus({});
  };

  const passed = TEST_IDS.filter((id) => status[id] === true).length;
  const allPassed = passed === TEST_IDS.length;

  return {
    status,
    toggle,
    reset,
    passed,
    allPassed,
    total: TEST_IDS.length,
  };
}

export function useAllTestsPassed(): boolean {
  const [allPassed, setAllPassed] = useState(false);

  useEffect(() => {
    setAllPassed(getAllTestsPassed());
  }, []);

  return allPassed;
}
