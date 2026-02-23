"use client";

import { useTestChecklist } from "@/lib/use-test-checklist";
import { Button } from "@/components/design-system";
import type { TestId } from "@/lib/test-checklist";

const TEST_ITEMS: { id: TestId; label: string; tooltip: string }[] = [
  {
    id: "preferences-persist",
    label: "Preferences persist after refresh",
    tooltip: "Set preferences in Settings, refresh, confirm fields are prefilled.",
  },
  {
    id: "match-score-correct",
    label: "Match score calculates correctly",
    tooltip: "Set role keywords in Settings, check Dashboard for score badges.",
  },
  {
    id: "show-only-matches-toggle",
    label: '"Show only matches" toggle works',
    tooltip: "Enable toggle on Dashboard, confirm only jobs above threshold appear.",
  },
  {
    id: "save-job-persist",
    label: "Save job persists after refresh",
    tooltip: "Save a job on Dashboard, refresh, check Saved page.",
  },
  {
    id: "apply-new-tab",
    label: "Apply opens in new tab",
    tooltip: "Click Apply on any job card.",
  },
  {
    id: "status-update-persist",
    label: "Status update persists after refresh",
    tooltip: "Change status on a job, refresh, confirm status is unchanged.",
  },
  {
    id: "status-filter-works",
    label: "Status filter works correctly",
    tooltip: "Set status filter on Dashboard, confirm only matching jobs appear.",
  },
  {
    id: "digest-top-10",
    label: "Digest generates top 10 by score",
    tooltip: "Generate digest on Digest page, confirm 10 jobs sorted by match score.",
  },
  {
    id: "digest-persists",
    label: "Digest persists for the day",
    tooltip: "Generate digest, refresh, confirm digest still visible.",
  },
  {
    id: "no-console-errors",
    label: "No console errors on main pages",
    tooltip: "Visit /, /dashboard, /saved, /digest, /settings, open DevTools, confirm no errors.",
  },
];

function ChecklistItem({
  id,
  label,
  tooltip,
  checked,
  onToggle,
}: {
  id: string;
  label: string;
  tooltip: string;
  checked: boolean;
  onToggle: (checked: boolean) => void;
}) {
  return (
    <div className="group flex items-start gap-2">
      <input
        id={id}
        type="checkbox"
        checked={checked}
        onChange={(e) => onToggle(e.target.checked)}
        className="mt-1 h-4 w-4 flex-shrink-0 rounded border-text-primary/30 text-accent"
      />
      <div className="flex flex-col gap-0">
        <label htmlFor={id} className="cursor-pointer font-sans text-body-sm text-text-primary">
          {label}
        </label>
        <span
          className="cursor-help font-sans text-body-sm text-text-primary/60 underline decoration-dotted underline-offset-2"
          title={tooltip}
        >
          How to test
        </span>
      </div>
    </div>
  );
}

export default function TestPage() {
  const { status, toggle, reset, passed, allPassed, total } = useTestChecklist();

  return (
    <div className="mx-auto max-w-text px-4 py-16">
      <h1 className="font-serif text-heading-lg text-text-primary">
        Built-In Test Checklist
      </h1>
      <p className="mt-4 font-sans text-body text-text-primary/80">
        Verify core functionality before shipping.
      </p>

      <div className="mt-6 rounded border border-text-primary/15 bg-background p-4">
        <p className="font-serif text-heading-sm text-text-primary">
          Tests Passed: {passed} / {total}
        </p>
        {passed < total && (
          <p className="mt-2 font-sans text-body-sm text-warning">
            Resolve all issues before shipping.
          </p>
        )}
      </div>

      <div className="mt-6 flex flex-col gap-4">
        {TEST_ITEMS.map((item) => (
          <div
            key={item.id}
            className="rounded border border-text-primary/15 bg-background p-4"
          >
            <ChecklistItem
              id={item.id}
              label={item.label}
              tooltip={item.tooltip}
              checked={status[item.id] === true}
              onToggle={(checked) => toggle(item.id, checked)}
            />
          </div>
        ))}
      </div>

      <div className="mt-6">
        <Button variant="secondary" onClick={reset}>
          Reset Test Status
        </Button>
      </div>
    </div>
  );
}
