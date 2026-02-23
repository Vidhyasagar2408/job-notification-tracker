"use client";

interface PrimaryWorkspaceProps {
  children: React.ReactNode;
}

export function PrimaryWorkspace({ children }: PrimaryWorkspaceProps) {
  return (
    <main className="w-[70%] min-w-0 flex-1 border-r border-text-primary/10 bg-background p-4">
      {children}
    </main>
  );
}
