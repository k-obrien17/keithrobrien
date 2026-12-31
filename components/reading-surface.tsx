"use client";

import { useSyncExternalStore, type ReactNode } from "react";

// Lets a visitor flip one piece of content from the site's dark page (Night)
// to a light reading page (Paper). The menu and footer stay dark.
//
// The choice lives on <html data-reading="paper">, and the CSS in globals.css
// styles .reading-surface from that. An inline script in app/layout.tsx sets
// the attribute from the saved choice before first paint, so a returning
// reader never sees the page load dark and flip. Browser storage only
// remembers the choice; the switch still works when storage is blocked.
const KEY = "reading-surface";
const EVENT = "reading-surface-change";

function apply(paper: boolean) {
  if (paper) document.documentElement.dataset.reading = "paper";
  else delete document.documentElement.dataset.reading;
}

function subscribe(onChange: () => void) {
  const onStorage = (e: StorageEvent) => {
    if (e.key !== KEY) return;
    apply(e.newValue === "paper");
    onChange();
  };
  window.addEventListener(EVENT, onChange);
  window.addEventListener("storage", onStorage);
  return () => {
    window.removeEventListener(EVENT, onChange);
    window.removeEventListener("storage", onStorage);
  };
}

function readChoice(): boolean {
  return document.documentElement.dataset.reading === "paper";
}

export function ReadingSurface({ children }: { children: ReactNode }) {
  const paper = useSyncExternalStore(subscribe, readChoice, () => false);

  const toggle = () => {
    const next = !readChoice();
    apply(next);
    try {
      window.localStorage.setItem(KEY, next ? "paper" : "night");
    } catch {
      // Storage is blocked: the switch still works for this visit, it just
      // is not remembered.
    }
    window.dispatchEvent(new Event(EVENT));
  };

  return (
    <div className="reading-surface">
      <div className="max-w-[940px] mx-auto px-8 pt-6 flex justify-end">
        <button
          type="button"
          onClick={toggle}
          aria-pressed={paper}
          className="inline-flex min-h-[44px] items-center gap-2 border border-[var(--color-border-btn)] px-4 text-[12px] font-medium uppercase tracking-[0.12em] text-[var(--color-fg)] transition-colors hover:bg-[var(--color-bg-alt)]"
        >
          <span
            aria-hidden="true"
            className="reading-dot inline-block h-3 w-3 border border-[var(--color-fg)]"
          />
          Light background
        </button>
      </div>
      {children}
    </div>
  );
}
