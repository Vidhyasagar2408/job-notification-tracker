"use client";

type Status = "Not Started" | "In Progress" | "Shipped";

interface TopBarProps {
  currentStep?: number;
  totalSteps?: number;
  status?: Status;
}

export function TopBar({
  currentStep = 1,
  totalSteps = 4,
  status = "Not Started",
}: TopBarProps) {
  return (
    <header className="border-b border-text-primary/10 bg-background">
      <div className="flex items-center justify-between px-4 py-2">
        <div className="flex-1">
          <span className="font-sans text-body-sm font-medium text-text-primary">
            Job Notification App
          </span>
        </div>
        <div className="flex flex-1 items-center justify-center">
          <span className="font-sans text-body-sm text-text-primary/70">
            Step {currentStep} / {totalSteps}
          </span>
        </div>
        <div className="flex flex-1 justify-end">
          <span
            className={`inline-flex items-center rounded border px-2 py-1 font-sans text-body-sm ${
              status === "Shipped"
                ? "border-success bg-success/5 text-success"
                : status === "In Progress"
                  ? "border-accent bg-accent/5 text-accent"
                  : "border-text-primary/20 bg-text-primary/5 text-text-primary/70"
            }`}
          >
            {status}
          </span>
        </div>
      </div>
    </header>
  );
}
