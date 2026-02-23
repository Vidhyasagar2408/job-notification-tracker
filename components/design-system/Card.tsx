"use client";

interface CardProps {
  children: React.ReactNode;
  className?: string;
}

export function Card({ children, className = "" }: CardProps) {
  return (
    <div
      className={`rounded border border-text-primary/15 bg-background p-4 ${className}`}
    >
      {children}
    </div>
  );
}
