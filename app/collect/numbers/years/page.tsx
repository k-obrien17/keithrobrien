import Link from "next/link";
import { Section } from "@/components/section";
import { Note, NumbersHeader, numbersMetadata, yearLinkClass } from "@/components/numbers";
import { getYears } from "@/lib/collect";
import { getBestYears, getPeakYears, type Medium } from "@/lib/collect-numbers";

export const metadata = numbersMetadata(
  "years",
  "Years by the numbers",
  "Keith O'Brien's best years for albums, films and TV, by the average of his top five in each.",
);

const MEDIA: { key: Medium; label: string }[] = [
  { key: "album", label: "Albums" },
  { key: "film", label: "Films" },
  { key: "tv", label: "TV" },
];

export default function YearNumbersPage() {
  const best = getBestYears();
  const pages = new Set(getYears());

  return (
    <>
      <NumbersHeader current="years" title="Years">
        The average of my top five albums, films and TV seasons from each year.
      </NumbersHeader>
      <Section label="Best overall">
        <Note>{best.length} years have a full top five in all three.</Note>
        <table className="w-full text-[15px] tabular-nums">
          <thead>
            <tr className="border-b border-[var(--color-border)] text-[12px] uppercase tracking-[0.1em] text-[var(--color-muted)]">
              <th scope="col" className="py-2 text-left font-medium">Year</th>
              {MEDIA.map((m) => (
                <th key={m.key} scope="col" className="py-2 text-right font-medium">{m.label}</th>
              ))}
              <th scope="col" className="py-2 text-right font-medium">All</th>
            </tr>
          </thead>
          <tbody>
            {best.slice(0, 10).map((y) => (
              <tr key={y.year} className="border-b border-[var(--color-border-row)] last:border-b-0">
                <th scope="row" className="text-left font-normal">
                  <Link href={`/collect/${y.year}`} className={yearLinkClass}>{y.year}</Link>
                </th>
                {MEDIA.map((m) => (
                  <td key={m.key} className="text-right text-[var(--color-muted)]">{y[m.key].toFixed(2)}</td>
                ))}
                <td className="text-right font-bold text-[var(--color-accent)]">{y.overall.toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Section>
      <Section label="Peaks">
        <Note>The best five years for each one on its own.</Note>
        <dl className="grid grid-cols-3 gap-x-3 sm:gap-x-5">
          {MEDIA.map((m) => (
            <div key={m.key}>
              <dt className="text-[12px] font-medium uppercase tracking-[0.1em] text-[var(--color-muted)]">
                {m.label}
              </dt>
              {getPeakYears(m.key, 5).map((y) => (
                <dd key={y.year} className="flex flex-wrap items-baseline gap-x-2 text-[15px] tabular-nums">
                  {pages.has(y.year) ? (
                    <Link href={`/collect/${y.year}`} className={yearLinkClass}>{y.year}</Link>
                  ) : (
                    <span className="inline-flex min-h-[44px] items-center font-bold text-[var(--color-fg)]">{y.year}</span>
                  )}
                  <span className="text-[13px] text-[var(--color-muted)]">{y.score.toFixed(2)}</span>
                </dd>
              ))}
            </div>
          ))}
        </dl>
      </Section>
    </>
  );
}
