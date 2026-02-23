"use client";

interface SecondaryPanelProps {
  children: React.ReactNode;
}

export function SecondaryPanel({ children }: SecondaryPanelProps) {
  return (
    <aside className="w-[30%] min-w-[280px] flex-shrink-0 bg-background p-4">
      {children}
    </aside>
  );
}
