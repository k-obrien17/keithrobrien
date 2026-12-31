import type { Metadata } from "next";
import { CollectHeader } from "@/components/collect-header";
import { Section } from "@/components/section";
import { ComingSoon, RankedRow } from "@/components/collect-lists";
import data from "@/content/collect/albums.json";

type Entry = {
  title: string;
  artist: string;
  year: number | null;
  score: number;
  type: string;
  mb_url: string | null;
};

export const metadata: Metadata = {
  title: "Albums",
  description:
    "Keith O'Brien's top-ranked albums, pulled from a personal album-ranking app. Exact order, not a vibe.",
  alternates: { canonical: "/collect/albums" },
  openGraph: {
    title: "Keith O'Brien — Albums",
    description: "Top-ranked albums, out of 10.",
    url: "/collect/albums",
    type: "website",
    siteName: "Keith O'Brien",
    images: ["/collect-share.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Keith O'Brien — Albums",
    description: "Top-ranked albums, out of 10.",
    images: ["/collect-share.png"],
  },
};

const SITE_URL = "https://www.keithrobrien.com";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "Albums",
  description:
    "Keith O'Brien's top-ranked albums, pulled from a personal album-ranking app. Exact order, not a vibe.",
  url: `${SITE_URL}/collect/albums`,
  isPartOf: { "@id": `${SITE_URL}/#website` },
  author: { "@id": `${SITE_URL}/#person` },
};

export default function AlbumsPage() {
  const top = data.top_albums as Entry[];

  return (
    <>
      <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      <CollectHeader crumb="// collect · albums" title="Albums">
        <p>
          My top albums, from a ranking app I built. I score each one out of 10,
          to two decimals, and the scores set the order. Links go to MusicBrainz.
        </p>
      </CollectHeader>

      <Section label="Top albums">
        {top.length ? (
          <ol>
            {top.map((entry, idx) => (
              <RankedRow
                key={`top-${idx}`}
                rank={idx + 1}
                href={entry.mb_url}
                score={entry.score.toFixed(2)}
              >
                {entry.title}
                <span className="text-[var(--color-muted)]">
                  {" "}
                  · {entry.artist}
                  {entry.year ? ` (${entry.year})` : null}
                </span>
              </RankedRow>
            ))}
          </ol>
        ) : (
          <ComingSoon />
        )}
      </Section>
    </>
  );
}
