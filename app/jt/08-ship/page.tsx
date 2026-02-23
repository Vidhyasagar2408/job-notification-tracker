"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getAllTestsPassed } from "@/lib/test-checklist";

export default function ShipPage() {
  const [allPassed, setAllPassed] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setAllPassed(getAllTestsPassed());
  }, []);

  if (!mounted) {
    return (
      <div className="mx-auto max-w-text px-4 py-16">
        <p className="font-sans text-body text-text-primary/80">Loading…</p>
      </div>
    );
  }

  if (!allPassed) {
    return (
      <div className="mx-auto max-w-text px-4 py-16">
        <h1 className="font-serif text-heading-lg text-text-primary">
          Ship
        </h1>
        <p className="mt-4 font-sans text-body text-text-primary/80">
          Complete all tests before shipping.
        </p>
        <div className="mt-6 rounded border border-text-primary/15 bg-background p-6">
          <p className="font-sans text-body text-text-primary/80">
            Complete all tests before shipping.
          </p>
          <Link
            href="/jt/07-test"
            className="mt-4 inline-block font-sans text-body-sm font-medium text-accent"
          >
            Go to Test Checklist →
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-text px-4 py-16">
      <h1 className="font-serif text-heading-lg text-text-primary">
        Ship
      </h1>
      <p className="mt-4 font-sans text-body text-text-primary/80">
        All tests passed. Ready to ship.
      </p>
    </div>
  );
}
