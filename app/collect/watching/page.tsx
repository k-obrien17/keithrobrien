import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/container";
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

function TitleCell({ entry }: { entry: Entry }) {
  const label = (
    <>
      {entry.title}
      {entry.year ? (
        <span className="text-[var(--color-muted)]"> ({entry.year})</span>
      ) : null}
    </>
  );
  if (!entry.tmdb_url) {
    return <span className="text-[15px] text-[var(--color-fg)]">{label}</span>;
  }
  return (
    <a
      href={entry.tmdb_url}
      target="_blank"
      rel="noopener noreferrer"
      className="text-[15px] text-[var(--color-fg)] hover:text-[var(--color-accent)] transition-colors"
    >
      {label}
    </a>
  );
}

function Meta({ children }: { children: React.ReactNode }) {
  return (
    <span className="text-[13px] text-[var(--color-muted)] whitespace-nowrap tabular-nums mt-1 sm:mt-0">
      {children}
    </span>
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
  const recentTv = data.recent_tv as Entry[];

  return (
    <>
      <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      <Container className="pt-12 md:pt-16 pb-12">
        <p className="mb-5 text-[12px] font-medium uppercase tracking-[0.14em] text-[var(--color-muted)]">
          Collect / Watching
        </p>
        <h1 className="text-[clamp(56px,13vw,112px)] font-bold leading-[0.86] tracking-[-0.055em] text-[var(--color-fg)]">
          Watching
        </h1>
        <div className="prose mt-8">
          <p>
            Movies and TV, pulled from a self-hosted media library I keep. Scores
            are my own, out of 10. Links go to TMDB. Not a review site, just what
            I&apos;ve actually watched and how it landed.
          </p>
        </div>
      </Container>

      <Section label="Top 10 films">
        <ol className="space-y-3">
          {top.map((entry, idx) => (
            <li
              key={`top-${idx}`}
              className="border-b border-[var(--color-border)] pb-3 last:border-b-0"
            >
              <div className="flex flex-col sm:flex-row sm:items-baseline sm:gap-4">
                <span className="text-[13px] text-[var(--color-muted)] tabular-nums w-6 shrink-0">
                  {idx + 1}
                </span>
                <span className="flex-1">
                  <TitleCell entry={entry} />
                </span>
                <Meta>{entry.score.toFixed(1)}</Meta>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <Section label="Top 10 TV shows">
        <p className="mb-6 text-[15px] text-[var(--color-muted)]">
          The average of my season scores, for shows with at least three.
        </p>
        <ol className="space-y-3">
          {topTv.map((entry, idx) => (
            <li
              key={`toptv-${idx}`}
              className="border-b border-[var(--color-border)] pb-3 last:border-b-0"
            >
              <div className="flex flex-col sm:flex-row sm:items-baseline sm:gap-4">
                <span className="text-[13px] text-[var(--color-muted)] tabular-nums w-6 shrink-0">
                  {idx + 1}
                </span>
                <span className="flex-1">
                  <TitleCell entry={entry} />
                </span>
                <Meta>{entry.score.toFixed(2)}</Meta>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <Section label="By year">
        <p className="text-[13px] text-[var(--color-muted)] mb-4">
          Favorite films by release year, ranked by score.
        </p>
        <ul className="flex flex-wrap gap-x-5 gap-y-3">
          {getFilmYears().map((y) => (
            <li key={y}>
              <Link
                href={`/collect/watching/${y}`}
                className="text-[15px] text-[var(--color-fg)] hover:text-[var(--color-accent)] transition-colors tabular-nums"
              >
                {y}
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <Section label="Recently rated">
        <p className="text-[13px] text-[var(--color-muted)] mb-4">
          The last {recent.length} I rated, newest first. TV scores are season averages.
        </p>
        <ul className="space-y-3">
          {recent.map((entry, idx) => (
            <li
              key={`recent-${idx}`}
              className="border-b border-[var(--color-border)] pb-3 last:border-b-0"
            >
              <div className="flex flex-col sm:flex-row sm:items-baseline sm:gap-4">
                <span className="flex-1">
                  <TitleCell entry={entry} />
                  {entry.type === "tv" ? (
                    <span className="text-[12px] text-[var(--color-muted)] ml-2 uppercase tracking-[0.06em]">
                      tv
                    </span>
                  ) : null}
                </span>
                <Meta>{entry.score.toFixed(1)}</Meta>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <Section label="Recently rated TV">
        <p className="text-[13px] text-[var(--color-muted)] mb-4">
          The last {recentTv.length} TV shows I rated, newest first. Scores are season averages.
        </p>
        <ul className="space-y-3">
          {recentTv.map((entry, idx) => (
            <li
              key={`recenttv-${idx}`}
              className="border-b border-[var(--color-border)] pb-3 last:border-b-0"
            >
              <div className="flex flex-col sm:flex-row sm:items-baseline sm:gap-4">
                <span className="flex-1">
                  <TitleCell entry={entry} />
                </span>
                <Meta>{entry.score.toFixed(1)}</Meta>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <Section label="Changelog">
        <Link
          href="/collect/changelog"
          className="text-[14px] text-[var(--color-fg)] hover:text-[var(--color-accent)] transition-colors"
        >
          Full changelog &rarr;
        </Link>
      </Section>
    </>
  );
}
