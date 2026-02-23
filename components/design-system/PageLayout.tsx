"use client";

import { TopBar } from "./TopBar";
import { ContextHeader } from "./ContextHeader";
import { PrimaryWorkspace } from "./PrimaryWorkspace";
import { SecondaryPanel } from "./SecondaryPanel";
import { ProofFooter } from "./ProofFooter";

interface PageLayoutProps {
  children: React.ReactNode;
  topBar?: {
    currentStep?: number;
    totalSteps?: number;
    status?: "Not Started" | "In Progress" | "Shipped";
  };
  header?: {
    headline: string;
    subtext: string;
  };
  sidebar?: React.ReactNode;
  proofItems?: { id: string; label: string; checked: boolean }[];
}

export function PageLayout({
  children,
  topBar = {},
  header = { headline: "Page Title", subtext: "Brief description of this view." },
  sidebar,
  proofItems,
}: PageLayoutProps) {
  return (
    <div className="flex min-h-screen flex-col">
      <TopBar
        currentStep={topBar.currentStep}
        totalSteps={topBar.totalSteps}
        status={topBar.status}
      />
      <ContextHeader headline={header.headline} subtext={header.subtext} />
      <div className="flex flex-1">
        <PrimaryWorkspace>{children}</PrimaryWorkspace>
        {sidebar && <SecondaryPanel>{sidebar}</SecondaryPanel>}
      </div>
      <ProofFooter items={proofItems} />
    </div>
  );
}
