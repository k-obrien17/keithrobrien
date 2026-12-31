"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Container } from "@/components/container";

const ITEMS = [
  { label: "Numbers", href: "/collect/numbers" },
  { label: "Watching", href: "/collect/watching" },
  { label: "Albums", href: "/collect/albums" },
  { label: "Music", href: "/collect/music" },
  { label: "By year", href: "/collect#years" },
];

/** The section menu shown across the top of every Collect page. */
export function CollectNav() {
  const pathname = usePathname();
  const isCurrent = (href: string) =>
    href === "/collect#years"
      ? /^\/collect\/\d{4}$/.test(pathname)
      : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <nav aria-label="Collect" className="border-b border-[var(--color-border)]">
      <Container className="flex flex-wrap justify-between gap-x-2 sm:justify-start sm:gap-x-8">
        {ITEMS.map((i) => (
          <Link
            key={i.href}
            href={i.href}
            aria-current={pathname === i.href ? "page" : isCurrent(i.href) ? "true" : undefined}
            className={`inline-flex min-h-[48px] min-w-[44px] items-center text-[13px] sm:min-w-0 sm:text-[14px] font-medium transition-colors hover:text-[var(--color-accent)] ${
              isCurrent(i.href) ? "text-[var(--color-accent)]" : "text-[var(--color-fg)]"
            }`}
          >
            {i.label}
          </Link>
        ))}
      </Container>
    </nav>
  );
}
