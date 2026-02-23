"use client";

interface StepExplanationProps {
  title?: string;
  children: React.ReactNode;
}

export function StepExplanation({ title = "Step details", children }: StepExplanationProps) {
  return (
    <div className="flex flex-col gap-4">
      <h3 className="font-serif text-heading-sm text-text-primary">{title}</h3>
      <div className="font-sans text-body-sm text-text-primary/80 leading-[1.7]">
        {children}
      </div>
    </div>
  );
}
