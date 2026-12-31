import type { Metadata } from "next";
import Link from "next/link";
import { CollectHeader } from "@/components/collect-header";
import { RankedRow } from "@/components/collect-lists";
import { YearGrid } from "@/components/year-grid";
import { Section } from "@/components/section";
import { getFilmYears } from "@/lib/collect";
import data from "@/content/collect/watching.json";

type Entry = {
  title: string;
  year: number | null;
  score: number;
  type: string;
  tmdb_url: string | null;
  logged?: string;
};

export const metadata: Metadata = {
  title: "Watching",
  description:
    "Movies and TV Keith O'Brien is watching: a top 10 of all time and the most recently rated, pulled from a self-hosted media library.",
  alternates: { canonical: "/collect/watching" },
  openGraph: {
    title: "Keith O'Brien — Watching",
    description: "Top 10 films and top 10 TV shows of all time, plus what I've rated most recently.",
    url: "/collect/watching",
    type: "website",
    siteName: "Keith O'Brien",
    images: ["/collect-share.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Keith O'Brien — Watching",
    description: "Top 10 films and top 10 TV shows of all time, plus what I've rated most recently.",
    images: ["/collect-share.png"],
  },
};

function EntryRow({ entry, rank, digits = 1 }: { entry: Entry; rank?: number; digits?: number }) {
  return (
    <RankedRow rank={rank} href={entry.tmdb_url} score={entry.score.toFixed(digits)}>
      {entry.title}
      {entry.year ? <span className="text-[var(--color-muted)]"> ({entry.year})</span> : null}
      {entry.type === "tv" && rank === undefined ? (
        <span className="ml-2 text-[12px] uppercase tracking-[0.06em] text-[var(--color-muted)]">tv</span>
      ) : null}
    </RankedRow>
  );
}

const SITE_URL = "https://www.keithrobrien.com";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "Watching",
  description:
    "Movies and TV Keith O'Brien is watching: a top 10 of all time and the most recently rated.",
  url: `${SITE_URL}/collect/watching`,
  isPartOf: { "@id": `${SITE_URL}/#website` },
  author: { "@id": `${SITE_URL}/#person` },
};

export default function WatchingPage() {
  const top = data.top_movies as Entry[];
  const topTv = data.top_tv as Entry[];
  const recent = data.recently_watched as Entry[];

  return (
    <>
      <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      <CollectHeader crumb="// collect · watching" title="Watching">
        <p>
          Movies and TV, pulled from a self-hosted media library I keep. Scores
          are my own, out of 10. Links go to TMDB. Not a review site, just what
          I&apos;ve actually watched and how it landed.
        </p>
      </CollectHeader>

      <Section label="Top 10 films">
        <ol>
          {top.map((entry, idx) => (
            <EntryRow key={`top-${idx}`} entry={entry} rank={idx + 1} />
          ))}
        </ol>
      </Section>

      <Section label="Top 10 TV shows">
        <p className="mb-6 text-[15px] text-[var(--color-muted)]">
          The average of my season scores, for shows with at least three.
        </p>
        <ol>
          {topTv.map((entry, idx) => (
            <EntryRow key={`toptv-${idx}`} entry={entry} rank={idx + 1} digits={2} />
          ))}
        </ol>
      </Section>

      <Section label="By year">
        <p className="text-[13px] text-[var(--color-muted)] mb-4">
          Favorite films by release year, ranked by score.
        </p>
        <YearGrid years={getFilmYears()} base="/collect/watching" label="Films of" />
      </Section>

      <Section label="Recently rated">
        <p className="text-[13px] text-[var(--color-muted)] mb-4">
          The last {recent.length} I rated, newest first.{recent.some((e) => e.type === "tv") ? " TV scores are season averages." : ""}
        </p>
        <ul>
          {recent.map((entry, idx) => (
            <EntryRow key={`recent-${idx}`} entry={entry} />
          ))}
        </ul>
      </Section>

      <Section label="Changelog">
        <Link
          href="/collect/changelog"
          className="inline-flex min-h-[44px] items-center text-[14px] text-[var(--color-fg)] hover:text-[var(--color-accent)] transition-colors"
        >
          Full changelog &rarr;
        </Link>
      </Section>
    </>
  );
}
