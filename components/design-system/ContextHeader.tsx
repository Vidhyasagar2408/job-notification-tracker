"use client";

interface ContextHeaderProps {
  headline: string;
  subtext: string;
}

export function ContextHeader({ headline, subtext }: ContextHeaderProps) {
  return (
    <header className="border-b border-text-primary/10 bg-background px-4 py-4">
      <h1 className="max-w-text font-serif text-heading-lg text-text-primary">
        {headline}
      </h1>
      <p className="mt-2 max-w-text font-sans text-body text-text-primary/80">
        {subtext}
      </p>
    </header>
  );
}
