import type { Metadata } from "next";
import Link from "next/link";
import { Section } from "@/components/section";
import { CollectHeader } from "@/components/collect-header";
import { ComingSoon } from "@/components/collect-lists";
import { getMusicYears } from "@/lib/collect";

export const metadata: Metadata = {
  title: "Music",
  description:
    "Keith O'Brien's music: songs of the year by year, plus an all-time list. Hand-curated, with Spotify links.",
  alternates: { canonical: "/collect/music" },
  openGraph: {
    title: "Keith O'Brien — Music",
    description: "Songs of the year, by year, plus an all-time list.",
    url: "/collect/music",
    type: "website",
    siteName: "Keith O'Brien",
    images: ["/collect-share.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Keith O'Brien — Music",
    description: "Songs of the year, by year, plus an all-time list.",
    images: ["/collect-share.png"],
  },
};

const SITE_URL = "https://www.keithrobrien.com";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "Music",
  description:
    "Keith O'Brien's music: songs of the year by year, plus an all-time list. Hand-curated, with Spotify links.",
  url: `${SITE_URL}/collect/music`,
  isPartOf: { "@id": `${SITE_URL}/#website` },
  author: { "@id": `${SITE_URL}/#person` },
};

export default function MusicPage() {
  const years = getMusicYears();

  return (
    <>
      <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      <CollectHeader crumb="// collect · music" title="Music">
        <p>
          What I&apos;m listening to, kept by hand. Each year has its
          songs in alphabetical order, with a Spotify link; an all-time list is on the way.
        </p>
      </CollectHeader>

      <Section label="By year">
        {years.length ? (
          <ul className="space-y-3">
            {years.map((y) => (
              <li
                key={y}
                className="border-b border-[var(--color-border)] pb-3 last:border-b-0"
              >
                <Link
                  href={`/collect/music/${y}`}
                  className="group flex items-baseline gap-4"
                >
                  <span className="text-[15px] text-[var(--color-fg)] group-hover:text-[var(--color-accent)] transition-colors">
                    Songs of {y}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <ComingSoon />
        )}
      </Section>

      <Section label="All time">
        <ComingSoon />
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
