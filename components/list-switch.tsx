"use client";

import { useState, type ReactNode } from "react";

/** A row of buttons that swaps between versions of the same list. */
export function ListSwitch({
  label,
  options,
}: {
  label: string;
  options: { name: string; content: ReactNode }[];
}) {
  const [current, setCurrent] = useState(0);
  if (options.length < 2) return options[0]?.content ?? null;
  return (
    <>
      <div role="group" aria-label={label} className="mb-8 flex flex-wrap gap-2">
        {options.map((o, i) => (
          <button
            key={o.name}
            type="button"
            aria-pressed={i === current}
            onClick={() => setCurrent(i)}
            className={`min-h-[44px] cursor-pointer border px-4 text-[14px] font-medium transition-colors ${
              i === current
                ? "border-[var(--color-accent)] text-[var(--color-accent)]"
                : "border-[var(--color-border-btn)] text-[var(--color-fg)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
            }`}
          >
            {o.name}
          </button>
        ))}
      </div>
      {options[current].content}
    </>
  );
}
