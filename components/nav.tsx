"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

// Site menu (Night look). Sticky, translucent, uppercase labels; the current
// section is yellow and the four-colour line runs along its bottom edge. Verb lane on the left; the Total Emphasis proprietorship and
// "say hi" mailto sit in the right-side slot. URL slugs stay put (/writing,
// /projects) while labels read as verbs, so no live URLs move.
const LINKS = [
  { href: "/writing", label: "write" },
  { href: "/projects", label: "build" },
  { href: "/collect", label: "collect" },
  { href: "/about", label: "about" },
];

const EMAIL = "keith@totalemphasis.com";
const TE_URL = "https://totalemphasis.com";

export function Nav() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const isActive = (href: string) => pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-40 bg-[color-mix(in_srgb,var(--color-bg)_90%,transparent)] backdrop-blur-[8px]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-4 focus:z-50 focus:px-3 focus:py-1.5 focus:text-[12.5px] focus:bg-[var(--color-fg)] focus:text-[var(--color-bg)]"
      >
        Skip to content
      </a>
      <nav className="max-w-[940px] mx-auto px-8 flex items-center justify-between text-[12px] font-medium uppercase tracking-[0.12em]">
        <Link
          href="/"
          className="inline-flex min-h-[56px] items-center font-bold text-[var(--color-fg)] transition-opacity hover:opacity-55"
        >
          Keith O&apos;Brien
        </Link>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-[26px]">
          {LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={isActive(link.href) ? "page" : undefined}
              className={`inline-flex min-h-[44px] items-center transition-opacity hover:opacity-55 ${
                isActive(link.href)
                  ? "text-[var(--color-accent)]"
                  : "text-[var(--color-muted)]"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <a
            href={TE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-1 text-[var(--color-muted)] transition-opacity hover:opacity-55"
          >
            total emphasis <span aria-hidden="true">↗</span>
          </a>
          <a
            href={`mailto:${EMAIL}`}
            className="inline-flex min-h-[44px] items-center text-[var(--color-fg)] transition-opacity hover:opacity-55"
          >
            say hi
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden min-h-[44px] min-w-[44px] uppercase tracking-[0.12em] text-[var(--color-muted)] transition-opacity hover:opacity-55"
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
        >
          {isOpen ? "close" : "menu"}
        </button>
      </nav>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden border-t border-[var(--color-border)]">
          <div className="max-w-[940px] mx-auto px-8 py-2 flex flex-col text-[13px] font-medium uppercase tracking-[0.12em]">
            {LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                aria-current={isActive(link.href) ? "page" : undefined}
                className={`flex min-h-[44px] items-center transition-opacity hover:opacity-55 ${
                  isActive(link.href)
                    ? "text-[var(--color-accent)]"
                    : "text-[var(--color-muted)]"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <a
              href={TE_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setIsOpen(false)}
              className="flex min-h-[44px] items-center gap-1 text-[var(--color-muted)] transition-opacity hover:opacity-55"
            >
              total emphasis <span aria-hidden="true">↗</span>
            </a>
            <a
              href={`mailto:${EMAIL}`}
              onClick={() => setIsOpen(false)}
              className="flex min-h-[44px] items-center text-[var(--color-fg)] transition-opacity hover:opacity-55"
            >
              say hi
            </a>
          </div>
        </div>
      )}
      <div className="spectrum" aria-hidden="true" />
    </header>
  );
}
