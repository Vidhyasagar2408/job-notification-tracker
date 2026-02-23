"use client";

import { useEffect, useState } from "react";
import { Card } from "@/components/design-system";
import { Input } from "@/components/design-system";
import { Select } from "@/components/design-system";
import { Checkbox } from "@/components/design-system";
import { Button } from "@/components/design-system";
import { usePreferences } from "@/lib/use-preferences";
import {
  DEFAULT_PREFERENCES,
  type UserPreferences,
  type JobMode,
} from "@/lib/preferences";
import { JOBS } from "@/lib/jobs-data";

const MODES: JobMode[] = ["Remote", "Hybrid", "Onsite"];

const EXPERIENCE_OPTIONS = [
  { value: "Fresher", label: "Fresher" },
  { value: "0-1", label: "0-1" },
  { value: "1-3", label: "1-3" },
  { value: "3-5", label: "3-5" },
];

const LOCATIONS = Array.from(new Set(JOBS.map((j) => j.location))).sort();

export default function SettingsPage() {
  const { preferences, setPreferences } = usePreferences();
  const [form, setForm] = useState<UserPreferences>(DEFAULT_PREFERENCES);

  useEffect(() => {
    if (preferences) {
      setForm(preferences);
    }
  }, [preferences]);

  const update = <K extends keyof UserPreferences>(
    key: K,
    value: UserPreferences[K]
  ) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const toggleMode = (mode: JobMode, checked: boolean) => {
    setForm((prev) => ({
      ...prev,
      preferredMode: checked
        ? [...prev.preferredMode, mode]
        : prev.preferredMode.filter((m) => m !== mode),
    }));
  };

  const toggleLocation = (loc: string, checked: boolean) => {
    setForm((prev) => ({
      ...prev,
      preferredLocations: checked
        ? [...prev.preferredLocations, loc]
        : prev.preferredLocations.filter((l) => l !== loc),
    }));
  };

  const handleSave = () => {
    setPreferences(form);
  };

  return (
    <div className="mx-auto max-w-text px-4 py-16">
      <h1 className="font-serif text-heading-lg text-text-primary">Settings</h1>
      <p className="mt-4 font-sans text-body text-text-primary/80">
        Configure your job preferences.
      </p>

      <Card className="mt-6">
        <div className="flex flex-col gap-6">
          <Input
            label="Role keywords"
            placeholder="e.g. Frontend, React, SDE, Intern"
            value={form.roleKeywords}
            onChange={(e) => update("roleKeywords", e.target.value)}
          />

          <div>
            <label className="mb-2 block font-sans text-body-sm font-medium text-text-primary">
              Preferred locations
            </label>
            <div className="flex flex-wrap gap-4">
              {LOCATIONS.map((loc) => (
                <Checkbox
                  key={loc}
                  id={`loc-${loc}`}
                  label={loc}
                  checked={form.preferredLocations.includes(loc)}
                  onChange={(checked) => toggleLocation(loc, checked)}
                />
              ))}
            </div>
          </div>

          <div>
            <label className="mb-2 block font-sans text-body-sm font-medium text-text-primary">
              Preferred mode
            </label>
            <div className="flex gap-6">
              {MODES.map((mode) => (
                <Checkbox
                  key={mode}
                  id={`mode-${mode}`}
                  label={mode}
                  checked={form.preferredMode.includes(mode)}
                  onChange={(checked) => toggleMode(mode, checked)}
                />
              ))}
            </div>
          </div>

          <Select
            label="Experience level"
            options={[{ value: "", label: "Select level" }, ...EXPERIENCE_OPTIONS]}
            value={form.experienceLevel}
            onChange={(e) =>
              update("experienceLevel", e.target.value as UserPreferences["experienceLevel"])
            }
          />

          <Input
            label="Skills"
            placeholder="e.g. React, Python, Java, SQL"
            value={form.skills}
            onChange={(e) => update("skills", e.target.value)}
          />

          <div>
            <label className="mb-2 block font-sans text-body-sm font-medium text-text-primary">
              Minimum match score: {form.minMatchScore}
            </label>
            <input
              type="range"
              min={0}
              max={100}
              value={form.minMatchScore}
              onChange={(e) =>
                update("minMatchScore", parseInt(e.target.value, 10))
              }
              className="w-full accent-accent"
            />
          </div>

          <Button variant="primary" onClick={handleSave}>
            Save preferences
          </Button>
        </div>
      </Card>
    </div>
  );
}
