import type { Film } from "@/lib/collect";

// The film and show of the year for /collect/[year], set as ruled columns
// under the hero (the album of the year sits in the hero with its cover).
// A pick that does not exist yet is left out, so no column ever says "TBD".
function Pick({ label, pick }: { label: string; pick: Film }) {
  const body = (
    <>
      <span className="block text-[12px] font-medium uppercase tracking-[0.14em] text-[var(--color-muted)]">
        {label}
      </span>
      <span className="mt-3 block text-[28px] font-bold leading-[1.1] tracking-[-0.03em] text-[var(--color-fg)] group-hover:text-[var(--color-accent)]">
        {pick.title}
      </span>
      <span className="mt-2 block text-[15px] text-[var(--color-muted)]">
        {pick.season ? <>Season {pick.season} &middot; </> : null}
        <span className="font-bold text-[var(--color-accent)]">
          {pick.score.toFixed(1)}
        </span>
      </span>
    </>
  );
  const cls =
    "group block border-t border-[var(--color-border)] py-6 md:border-t-0 md:border-l md:py-2 md:pl-6 md:first:border-l-0 md:first:pl-0";
  return pick.tmdb_url ? (
    <a href={pick.tmdb_url} target="_blank" rel="noopener noreferrer" className={cls}>
      {body}
    </a>
  ) : (
    <div className={cls}>{body}</div>
  );
}

export function YearHighlights({
  film,
  show,
}: {
  film: Film | null;
  show: Film | null;
}) {
  if (!film && !show) return null;
  return (
    <div className="grid grid-cols-1 md:grid-cols-2">
      {film ? <Pick label="Film of the year" pick={film} /> : null}
      {show ? <Pick label="Show of the year" pick={show} /> : null}
    </div>
  );
}
