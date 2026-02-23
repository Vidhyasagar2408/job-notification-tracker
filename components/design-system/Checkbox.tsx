"use client";

interface CheckboxProps {
  id: string;
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}

export function Checkbox({ id, label, checked, onChange }: CheckboxProps) {
  return (
    <label
      htmlFor={id}
      className="flex cursor-pointer items-center gap-2 font-sans text-body-sm text-text-primary"
    >
      <input
        id={id}
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="h-4 w-4 rounded border-text-primary/30 text-accent transition-colors duration-[175ms] ease-in-out focus:ring-accent"
      />
      <span>{label}</span>
    </label>
  );
}
