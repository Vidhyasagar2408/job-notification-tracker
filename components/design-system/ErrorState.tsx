"use client";

import { Button } from "./Button";

interface ErrorStateProps {
  title: string;
  message: string;
  action?: {
    label: string;
    onClick: () => void;
  };
}

export function ErrorState({ title, message, action }: ErrorStateProps) {
  return (
    <div className="flex max-w-text flex-col gap-4 rounded border border-text-primary/15 bg-background p-4">
      <h3 className="font-serif text-heading-sm text-text-primary">{title}</h3>
      <p className="font-sans text-body text-text-primary/80">{message}</p>
      {action && (
        <Button variant="primary" onClick={action.onClick}>
          {action.label}
        </Button>
      )}
    </div>
  );
}
