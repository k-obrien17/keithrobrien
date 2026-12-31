import type { Metadata } from "next";
import { CollectHeader } from "@/components/collect-header";
import { Section } from "@/components/section";
import { getCollectChangelog, type ChangelogEntry } from "@/lib/site-content";

export const metadata: Metadata = {
  title: "Changelog",
  description:
    "Every change to Keith O'Brien's living lists: Theseus' Playlist, the Best-of-YYYY playlists, and the movies/TV top 10s.",
  alternates: { canonical: "/collect/changelog" },
  openGraph: {
    title: "Keith O'Brien — Changelog",
    description: "Every change to the living lists in /collect.",
    url: "/collect/changelog",
    type: "website",
    siteName: "Keith O'Brien",
    images: ["/collect-share.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Keith O'Brien — Changelog",
    description: "Every change to the living lists in /collect.",
    images: ["/collect-share.png"],
  },
};

function domainLabel(entry: ChangelogEntry): string {
  switch (entry.domain) {
    case "playlist":
      return "Theseus' Playlist";
    case "best-of":
      return entry.year ? `Best of ${entry.year}` : "Best of";
    case "movies":
      return "Movies";
    case "tv":
      return "TV";
    case "annual":
      return entry.year ? `${entry.year} Films` : "Annual";
  }
}

function describeEntry(entry: ChangelogEntry): string {
  const withYear = entry.year ? `${entry.title} (${entry.year})` : entry.title;
  const listSize = entry.domain === "annual" ? "top 5" : "top 10";
  switch (entry.type) {
    case "added":
      return `+ ${entry.title}${entry.artists ? ` · ${entry.artists}` : ""}`;
    case "removed":
      return `− ${entry.title}${entry.artists ? ` · ${entry.artists}` : ""}`;
    case "entered":
      return `entered the ${listSize}: ${withYear}, at #${entry.rank}`;
    case "exited":
      return `left the ${listSize}: ${withYear}, was #${entry.previousRank}`;
    case "rank-change":
      return `${withYear} moved #${entry.previousRank} → #${entry.rank}`;
    case "watched":
      return `watched ${withYear}`;
  }
}

function EntryRow({ entry }: { entry: ChangelogEntry }) {
  return (
    <li className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 border-b border-[var(--color-border)] py-3 text-[14px] last:border-b-0 sm:flex-nowrap">
      <span className="text-[12px] uppercase tracking-[0.06em] text-[var(--color-faint)] shrink-0 sm:w-[110px]">
        {domainLabel(entry)}
      </span>
      <span className="order-last w-full min-w-0 text-[var(--color-fg)] [overflow-wrap:anywhere] sm:order-none sm:w-auto sm:flex-1">{describeEntry(entry)}</span>
      <span className="text-[var(--color-faint)] shrink-0 whitespace-nowrap text-right text-[13px]">
        {new Date(entry.date).toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
          year: "numeric",
          timeZone: "UTC",
        })}
      </span>
    </li>
  );
}

export default function ChangelogPage() {
  const entries = getCollectChangelog();

  return (
    <>
      <CollectHeader crumb="// collect · changelog" title="Changelog">
        <p>
          Every change to the living lists in /collect: tracks moving in and
          out of Theseus&apos; Playlist and the Best-of-YYYY playlists, and
          titles entering, leaving, or reshuffling the movies and TV top 10s
          and the per-year top 5 film lists.
        </p>
      </CollectHeader>

      <Section label="History">
        {entries.length ? (
          <ul className="flex flex-col gap-0">
            {entries.map((entry, i) => (
              <EntryRow key={`${entry.domain}-${entry.type}-${entry.date}-${i}`} entry={entry} />
            ))}
          </ul>
        ) : (
          <p className="text-[14px] text-[var(--color-muted)]">
            Nothing logged yet. Check back after the next update.
          </p>
        )}
      </Section>
    </>
  );
}
