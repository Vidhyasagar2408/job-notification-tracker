"use client";

interface ProofItem {
  id: string;
  label: string;
  checked: boolean;
}

interface ProofFooterProps {
  items?: ProofItem[];
}

const defaultItems: ProofItem[] = [
  { id: "1", label: "UI Built", checked: false },
  { id: "2", label: "Logic Working", checked: false },
  { id: "3", label: "Test Passed", checked: false },
  { id: "4", label: "Deployed", checked: false },
];

export function ProofFooter({ items = defaultItems }: ProofFooterProps) {
  return (
    <footer className="border-t border-text-primary/10 bg-background px-4 py-4">
      <div className="flex flex-wrap gap-4">
        {items.map((item) => (
          <label
            key={item.id}
            className="flex cursor-pointer items-center gap-2 font-sans text-body-sm text-text-primary"
          >
            <span
              className={`flex h-4 w-4 flex-shrink-0 items-center justify-center rounded border transition-colors duration-[175ms] ease-in-out ${
                item.checked
                  ? "border-success bg-success text-background"
                  : "border-text-primary/30 bg-background"
              }`}
            >
              {item.checked && (
                <svg
                  width="10"
                  height="10"
                  viewBox="0 0 10 10"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M1 5L4 8L9 2" />
                </svg>
              )}
            </span>
            <span>{item.label}</span>
          </label>
        ))}
      </div>
    </footer>
  );
}
