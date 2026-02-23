"use client";

import { Input, Select } from "@/components/design-system";

export interface FilterState {
  keyword: string;
  location: string;
  mode: string;
  experience: string;
  source: string;
  sort: string;
  status: string;
}

interface FilterBarProps {
  filters: FilterState;
  onChange: (filters: FilterState) => void;
  locations: string[];
}

const MODE_OPTIONS = [
  { value: "", label: "All modes" },
  { value: "Remote", label: "Remote" },
  { value: "Hybrid", label: "Hybrid" },
  { value: "Onsite", label: "Onsite" },
];

const EXPERIENCE_OPTIONS = [
  { value: "", label: "All levels" },
  { value: "Fresher", label: "Fresher" },
  { value: "0-1", label: "0-1" },
  { value: "1-3", label: "1-3" },
  { value: "3-5", label: "3-5" },
];

const SOURCE_OPTIONS = [
  { value: "", label: "All sources" },
  { value: "LinkedIn", label: "LinkedIn" },
  { value: "Naukri", label: "Naukri" },
  { value: "Indeed", label: "Indeed" },
];

const SORT_OPTIONS = [
  { value: "latest", label: "Latest" },
  { value: "match", label: "Match Score" },
  { value: "oldest", label: "Oldest" },
  { value: "salary-high", label: "Salary (high first)" },
  { value: "salary-low", label: "Salary (low first)" },
];

const STATUS_OPTIONS = [
  { value: "", label: "All" },
  { value: "Not Applied", label: "Not Applied" },
  { value: "Applied", label: "Applied" },
  { value: "Rejected", label: "Rejected" },
  { value: "Selected", label: "Selected" },
];

export function FilterBar({ filters, onChange, locations }: FilterBarProps) {
  const locationOptions = [
    { value: "", label: "All locations" },
    ...locations.map((loc) => ({ value: loc, label: loc })),
  ];

  const update = (key: keyof FilterState, value: string) => {
    onChange({ ...filters, [key]: value });
  };

  return (
    <div className="rounded border border-text-primary/15 bg-background p-4">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        <Input
          label="Keyword"
          placeholder="Search title or company"
          value={filters.keyword}
          onChange={(e) => update("keyword", e.target.value)}
        />
        <Select
          label="Location"
          options={locationOptions}
          value={filters.location}
          onChange={(e) => update("location", e.target.value)}
        />
        <Select
          label="Mode"
          options={MODE_OPTIONS}
          value={filters.mode}
          onChange={(e) => update("mode", e.target.value)}
        />
        <Select
          label="Experience"
          options={EXPERIENCE_OPTIONS}
          value={filters.experience}
          onChange={(e) => update("experience", e.target.value)}
        />
        <Select
          label="Source"
          options={SOURCE_OPTIONS}
          value={filters.source}
          onChange={(e) => update("source", e.target.value)}
        />
        <Select
          label="Status"
          options={STATUS_OPTIONS}
          value={filters.status}
          onChange={(e) => update("status", e.target.value)}
        />
        <Select
          label="Sort"
          options={SORT_OPTIONS}
          value={filters.sort}
          onChange={(e) => update("sort", e.target.value)}
        />
      </div>
    </div>
  );
}
