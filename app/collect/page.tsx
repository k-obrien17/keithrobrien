import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/container";
import { CollectHeader } from "@/components/collect-header";
import { GoatRow } from "@/components/goat-row";
import { getYears } from "@/lib/collect";

export const metadata: Metadata = {
  title: "Collect",
  description:
    "What Keith O'Brien is watching, listening to, and reading: all-time top tens, songs of the year, and favorite films by year. Curated picks, not a feed.",
  alternates: { canonical: "/collect" },
  openGraph: {
    title: "Keith O'Brien — Collect",
    description:
      "What I'm watching, listening to, and reading. Curated picks, not a feed.",
    url: "/collect",
    type: "website",
    siteName: "Keith O'Brien",
    images: ["/opengraph-image"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Keith O'Brien — Collect",
    description:
      "What I'm watching, listening to, and reading. Curated picks, not a feed.",
    images: ["/opengraph-image"],
  },
};

type Lane = {
  label: string;
  href: string | null;
  blurb: string;
};

const LANES: Lane[] = [
  {
    label: "watching",
    href: "/collect/watching",
    blurb: "A top 10 of all time and the most recently logged, out of 10.",
  },
  {
    label: "albums",
    href: "/collect/albums",
    blurb: "A top 10 of all time, out of 10, from a ranking app I built.",
  },
  {
    label: "music",
    href: "/collect/music",
    blurb: "Songs of the year, ranked, with a Spotify link.",
  },
  {
    label: "reading",
    href: "/collect/reading",
    blurb: "Books and pieces worth keeping.",
  },
];

function LaneRow({ lane, n }: { lane: Lane; n: number }) {
  const inner = (
    <span className="max-w-[940px] mx-auto px-8 grid min-h-[60px] grid-cols-12 items-baseline gap-x-4 py-3">
      <span className="col-span-2 md:col-span-1 text-[13px] tracking-[0.1em] text-[var(--color-muted)]">
        {String(n).padStart(2, "0")}
      </span>
      <span className="col-span-10 md:col-span-4 text-[28px] font-bold capitalize leading-[1.1] tracking-[-0.03em] text-[var(--color-fg)] group-hover:text-[var(--color-accent)]">
        {lane.label}
      </span>
      <span className="col-span-10 col-start-3 md:col-span-7 md:col-start-auto text-[15px] text-[var(--color-muted)]">
        {lane.blurb}
      </span>
    </span>
  );
  const cls =
    "group block border-b border-[var(--color-border)] transition-colors hover:bg-[var(--color-bg-alt)]";
  return lane.href ? (
    <Link href={lane.href} className={cls}>
      {inner}
    </Link>
  ) : (
    <div className={cls}>{inner}</div>
  );
}

const SITE_URL = "https://www.keithrobrien.com";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "Collect",
  description:
    "What Keith O'Brien is watching, listening to, and reading: all-time top tens, songs of the year, and favorite films by year.",
  url: `${SITE_URL}/collect`,
  isPartOf: { "@id": `${SITE_URL}/#website` },
  author: { "@id": `${SITE_URL}/#person` },
};

export default function CollectPage() {
  return (
    <>
      <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      <CollectHeader crumb="// collect" title="Collect">
        <p>
          What I&apos;m watching, listening to, and reading. Curated picks, not
          a feed: the handful worth pointing at, kept up to date by hand.
        </p>
      </CollectHeader>

      <div className="border-t border-[var(--color-border)]">
        <Container className="py-10">
          <GoatRow />
        </Container>
      </div>

      <nav aria-label="Collect sections" className="border-t border-[var(--color-border)]">
        {LANES.map((lane, i) => (
          <LaneRow key={lane.label} lane={lane} n={i + 1} />
        ))}
      </nav>

      <Container className="py-12">
        <h2 className="text-[12px] font-medium uppercase tracking-[0.14em] text-[var(--color-muted)]">
          By year
        </h2>
        <p className="mt-2 text-[15px] text-[var(--color-muted)]">
          Everything I loved in a given year, gathered on one page.
        </p>
        <ul className="mt-6 grid grid-cols-4 gap-2 sm:grid-cols-6 md:grid-cols-8">
          {getYears().map((y) => (
            <li key={y}>
              <Link
                href={`/collect/${y}`}
                className="flex min-h-[48px] items-center justify-center border border-[var(--color-border)] text-[16px] font-bold tracking-[-0.02em] text-[var(--color-fg)] transition-colors hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
              >
                {y}
              </Link>
            </li>
          ))}
        </ul>
        <Link
          href="/collect/changelog"
          className="mt-6 inline-flex min-h-[44px] items-center text-[14px] text-[var(--color-muted)] hover:text-[var(--color-accent)] transition-colors"
        >
          Changelog &rarr;
        </Link>
      </Container>
    </>
  );
}
