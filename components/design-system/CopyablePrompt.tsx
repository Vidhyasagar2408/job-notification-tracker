"use client";

import { useState } from "react";
import { Button } from "./Button";

interface CopyablePromptProps {
  content: string;
  label?: string;
}

export function CopyablePrompt({ content, label = "Prompt" }: CopyablePromptProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(content);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Copy failed - error handling could go here
    }
  };

  return (
    <div className="flex flex-col gap-2">
      {label && (
        <span className="font-sans text-body-sm font-medium text-text-primary">
          {label}
        </span>
      )}
      <div className="flex flex-col gap-2">
        <pre className="overflow-x-auto rounded border border-text-primary/15 bg-text-primary/5 p-4 font-sans text-body-sm text-text-primary whitespace-pre-wrap">
          {content}
        </pre>
        <Button variant="secondary" onClick={handleCopy} className="self-end">
          {copied ? "Copied" : "Copy"}
        </Button>
      </div>
    </div>
  );
}
