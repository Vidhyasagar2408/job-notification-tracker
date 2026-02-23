"use client";

interface ToastProps {
  message: string;
  onDismiss: () => void;
}

export function Toast({ message, onDismiss }: ToastProps) {
  return (
    <div
      role="alert"
      className="fixed bottom-4 right-4 z-50 max-w-sm rounded border border-text-primary/15 bg-background px-4 py-2 shadow-sm"
    >
      <p className="font-sans text-body-sm text-text-primary">{message}</p>
    </div>
  );
}
