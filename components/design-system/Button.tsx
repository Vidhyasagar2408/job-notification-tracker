"use client";

import { forwardRef } from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary";
  children: React.ReactNode;
}

const baseStyles =
  "inline-flex items-center justify-center rounded px-4 py-2 font-sans text-body-sm font-medium transition-all duration-[175ms] ease-in-out disabled:opacity-50 disabled:cursor-not-allowed";

const variants = {
  primary:
    "bg-accent text-background border border-accent hover:bg-accent/90 active:bg-accent/95",
  secondary:
    "bg-transparent text-text-primary border border-text-primary/30 hover:border-text-primary/50 hover:bg-text-primary/5 active:bg-text-primary/10",
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = "primary", className = "", children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={`${baseStyles} ${variants[variant]} ${className}`}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";
