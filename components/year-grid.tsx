import Link from "next/link";

/** The grid of year buttons used wherever a Collect page lists its years. */
export function YearGrid({
  years,
  base,
  label,
}: {
  years: number[];
  base: string;
  /** Spoken name before the year, e.g. "Songs of". */
  label: string;
}) {
  return (
    <ul className="grid grid-cols-4 gap-2 sm:grid-cols-6 md:grid-cols-8">
      {years.map((y) => (
        <li key={y}>
          <Link
            href={`${base}/${y}`}
            aria-label={`${label} ${y}`}
            className="flex min-h-[48px] items-center justify-center border border-[var(--color-border)] text-[16px] font-bold tracking-[-0.02em] text-[var(--color-fg)] transition-colors hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
          >
            {y}
          </Link>
        </li>
      ))}
    </ul>
  );
}
