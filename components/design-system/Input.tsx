"use client";

import { forwardRef } from "react";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, className = "", ...props }, ref) => {
    return (
      <div className="flex flex-col gap-1">
        {label && (
          <label className="font-sans text-body-sm font-medium text-text-primary">
            {label}
          </label>
        )}
        <input
          ref={ref}
          className={`w-full rounded border px-4 py-2 font-sans text-body-sm text-text-primary placeholder:text-text-primary/40 transition-colors duration-[175ms] ease-in-out focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent ${
            error ? "border-warning" : "border-text-primary/20"
          } ${className}`}
          {...props}
        />
        {error && (
          <p className="font-sans text-body-sm text-warning">{error}</p>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";
