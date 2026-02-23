"use client";

import { forwardRef } from "react";

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  options: { value: string; label: string }[];
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ label, options, className = "", ...props }, ref) => {
    return (
      <div className="flex flex-col gap-1">
        {label && (
          <label className="font-sans text-body-sm font-medium text-text-primary">
            {label}
          </label>
        )}
        <select
          ref={ref}
          className={`w-full rounded border border-text-primary/20 px-4 py-2 font-sans text-body-sm text-text-primary transition-colors duration-[175ms] ease-in-out focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent ${className}`}
          {...props}
        >
          {options.map(({ value, label: optLabel }) => (
            <option key={value} value={value}>
              {optLabel}
            </option>
          ))}
        </select>
      </div>
    );
  }
);

Select.displayName = "Select";
